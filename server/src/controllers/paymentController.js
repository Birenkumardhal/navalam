import { Donation } from "../models/index.js";
import { recordAudit } from "../services/audit.js";
import { createDonationRecord, openCheckout, markSuccessful, markFailed, publicDonation, refundDonation, verifyCheckoutSignature, verifyWebhookSignature } from "../services/payments.js";
import { paymentsConfigured } from "../config/env.js";
import { httpError } from "../utils/slug.js";

export async function createOrder(req, res) {
  const { donation } = await createDonationRecord(req.body);
  const checkout = await openCheckout(donation);
  res.status(201).json(checkout);
}

// Demo mode only: lets the site's demo checkout complete a gift while Razorpay keys are absent.
export async function demoConfirm(req, res) {
  if (paymentsConfigured()) throw httpError(403, "Demo confirmation is disabled when payments are configured.");
  const donation = await Donation.findById(req.body?.donationId);
  if (!donation) throw httpError(404, "Donation not found.");
  const method = String(req.body?.method || "").slice(0, 40);
  if (method) donation.method = method;
  const done = await markSuccessful(donation, {
    paymentId: `demo_${donation.orderReference}`,
    orderId: "",
    eventId: `demo:${donation._id}`,
    type: "demo.confirm",
  });
  res.json({ donation: publicDonation(done) });
}

export async function verifyPayment(req, res) {
  const donation = await verifyCheckoutSignature({
    orderId: req.body?.razorpay_order_id || req.body?.orderId,
    paymentId: req.body?.razorpay_payment_id || req.body?.paymentId,
    signature: req.body?.razorpay_signature || req.body?.signature,
  });
  res.json({ donation: publicDonation(donation) });
}

export async function webhook(req, res) {
  const raw = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
  verifyWebhookSignature(raw, req.get("x-razorpay-signature"));
  const event = JSON.parse(raw.toString("utf8"));
  const eventId = req.get("x-razorpay-event-id") || `${event.event}:${event.payload?.payment?.entity?.id || event.created_at}`;
  const payment = event.payload?.payment?.entity;
  const orderId = payment?.order_id;
  const donation = orderId ? await Donation.findOne({ razorpayOrderId: orderId }) : null;
  try {
    if (donation && (event.event === "payment.captured" || event.event === "order.paid")) {
      await markSuccessful(donation, { paymentId: payment.id, orderId, eventId, type: event.event });
    } else if (donation && event.event === "payment.failed") {
      await markFailed(donation, eventId);
    }
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }
  res.json({ ok: true });
}

export async function updateDonationStatus(req, res) {
  const donation = await Donation.findById(req.params.id);
  if (!donation) throw httpError(404, "Donation not found.");
  const status = String(req.body?.status || "");
  if (status === "successful" || status === "paid") throw httpError(400, "A gift becomes successful only after Razorpay verifies the payment.");
  if (status === "refunded") {
    await refundDonation(donation);
  } else if (status === "failed" && donation.status === "pending") {
    donation.status = "failed";
    await donation.save();
  } else if (status !== donation.status) {
    throw httpError(400, "Choose failed or refunded.");
  }
  await recordAudit(req, "update", "donation", donation._id, `${donation.orderReference} · ${donation.status}`);
  res.json({ donation });
}

// Demo mode only: records a failed attempt so the admin can see failed payments.
export async function demoFail(req, res) {
  if (paymentsConfigured()) throw httpError(403, "Demo failure is disabled when payments are configured.");
  const donation = await Donation.findById(req.body?.donationId);
  if (!donation) throw httpError(404, "Donation not found.");
  const method = String(req.body?.method || "").slice(0, 40);
  if (method) donation.method = method;
  const done = await markFailed(donation, `demo-fail:${donation._id}`);
  res.json({ donation: publicDonation(done) });
}
