import Razorpay from "razorpay";
import { Cause, Donation, PaymentEvent } from "../models/index.js";
import { env, paymentsConfigured } from "../config/env.js";
import { orderReference, safeEqual, signHmac } from "../utils/password.js";
import { httpError } from "../utils/slug.js";
import { LEGACY_CAUSE_SLUGS } from "./causes.js";

function client() {
  return new Razorpay({ key_id: env.razorpayKeyId, key_secret: env.razorpayKeySecret });
}

export function publicDonation(donation, cause = null) {
  const json = donation.toJSON ? donation.toJSON() : donation;
  return {
    id: json.id,
    donorName: json.donorName,
    email: json.email,
    phone: json.phone,
    amount: json.amount,
    currency: json.currency,
    type: json.type,
    method: json.method,
    status: json.status,
    transactionId: json.transactionId || json.orderReference,
    orderReference: json.orderReference,
    razorpayOrderId: json.razorpayOrderId || "",
    razorpayPaymentId: json.razorpayPaymentId || "",
    paidAt: json.paidAt,
    createdAt: json.createdAt,
    cause: cause ? { title: cause.title, slug: cause.slug } : (json.cause && json.cause.title ? { title: json.cause.title, slug: json.cause.slug } : null),
  };
}

export async function createDonationRecord(body) {
  const amount = Number(body?.amount);
  const donorName = String(body?.donorName || "").trim();
  const email = String(body?.email || "").trim();
  if (!donorName || !email || !Number.isInteger(amount) || amount < 10 || amount > 1000000) {
    throw httpError(400, "Enter your name, email, and an amount between ₹10 and ₹10,00,000.");
  }
  let cause = null;
  if (body?.causeId) cause = await Cause.findById(body.causeId);
  if (!cause && body?.causeSlug) {
    const slug = String(body.causeSlug);
    cause = await Cause.findOne({ slug: LEGACY_CAUSE_SLUGS[slug] || slug });
  }
  if ((body?.causeId || body?.causeSlug) && !cause) throw httpError(400, "Choose a valid cause.");

  const donation = await Donation.create({
    donorName,
    email,
    phone: String(body?.phone || "").trim(),
    amount,
    type: body?.type === "monthly" ? "monthly" : "one-time",
    method: String(body?.method || "UPI").slice(0, 40),
    status: "pending",
    orderReference: orderReference(),
    causeId: cause?._id || null,
  });
  return { donation, cause };
}

export async function openCheckout(donation) {
  if (!paymentsConfigured()) {
    return { configured: false, donation: publicDonation(donation) };
  }
  const order = await client().orders.create({
    amount: donation.amount * 100,
    currency: "INR",
    receipt: donation.orderReference,
    notes: { donationId: String(donation._id) },
  });
  donation.razorpayOrderId = order.id;
  await donation.save();
  return {
    configured: true,
    keyId: env.razorpayKeyId,
    order: { id: order.id, amount: order.amount, currency: order.currency },
    donation: publicDonation(donation),
  };
}

export async function markSuccessful(donation, { paymentId, orderId, eventId, type }) {
  const existing = await PaymentEvent.findOne({ eventId });
  if (existing) return Donation.findById(donation._id);
  if (donation.status !== "successful") {
    donation.status = "successful";
    donation.paidAt = donation.paidAt || new Date();
    donation.razorpayPaymentId = paymentId || donation.razorpayPaymentId;
    donation.razorpayOrderId = orderId || donation.razorpayOrderId;
    donation.transactionId = paymentId || donation.orderReference;
    // Demo-mode gifts never count towards a cause's public total.
    if (donation.causeId && !donation.appliedToCause && !String(donation.razorpayPaymentId).startsWith("demo_")) {
      await Cause.updateOne({ _id: donation.causeId }, { $inc: { raisedAmount: donation.amount } });
      donation.appliedToCause = true;
    }
    await donation.save();
  }
  await PaymentEvent.create({ eventId, type, donationId: donation._id, status: "processed" });
  return donation;
}

export async function markFailed(donation, eventId) {
  const existing = await PaymentEvent.findOne({ eventId });
  if (existing) return donation;
  if (donation.status === "pending") {
    donation.status = "failed";
    await donation.save();
  }
  await PaymentEvent.create({ eventId, type: "payment.failed", donationId: donation._id, status: "processed" });
  return donation;
}

export async function verifyCheckoutSignature({ orderId, paymentId, signature }) {
  if (!paymentsConfigured()) throw httpError(503, "Online payments are not configured.");
  if (!orderId || !paymentId || !signature) throw httpError(400, "Payment confirmation is incomplete.");
  const expected = signHmac(env.razorpayKeySecret, `${orderId}|${paymentId}`);
  if (!safeEqual(expected, signature)) throw httpError(400, "Payment signature could not be verified.");
  const donation = await Donation.findOne({ razorpayOrderId: orderId });
  if (!donation) throw httpError(404, "Donation not found.");
  return markSuccessful(donation, { paymentId, orderId, eventId: `verify:${paymentId}`, type: "checkout.verify" });
}

export function verifyWebhookSignature(rawBody, signature) {
  if (!env.razorpayWebhookSecret) throw httpError(503, "Webhook secret is not configured.");
  if (!signature) throw httpError(400, "Missing webhook signature.");
  const expected = signHmac(env.razorpayWebhookSecret, rawBody);
  if (!safeEqual(expected, signature)) throw httpError(400, "Webhook signature could not be verified.");
}

export async function refundDonation(donation) {
  if (donation.status !== "successful") throw httpError(400, "Only a successful gift can be refunded.");
  if (!donation.razorpayPaymentId || !paymentsConfigured()) {
    throw httpError(400, "This gift has no verified Razorpay payment to refund.");
  }
  await client().payments.refund(donation.razorpayPaymentId, { amount: donation.amount * 100 });
  if (donation.appliedToCause && donation.causeId) {
    await Cause.updateOne({ _id: donation.causeId }, { $inc: { raisedAmount: -donation.amount } });
    donation.appliedToCause = false;
  }
  donation.status = "refunded";
  await donation.save();
  return donation;
}
