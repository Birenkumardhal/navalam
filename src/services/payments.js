import { openDemoCheckout } from "@/services/demoCheckout";
import { apiFetch } from "@/lib/api";

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(window.Razorpay);
    script.onerror = () => reject(new Error("Could not open the payment window."));
    document.body.appendChild(script);
  });
}

export function openRazorpayCheckout({ keyId, order, donor, description }) {
  return loadRazorpay().then((Razorpay) => new Promise((resolve, reject) => {
    const checkout = new Razorpay({
      key: keyId,
      amount: order.amount,
      currency: order.currency,
      name: "Navalam Foundation",
      description,
      order_id: order.id,
      prefill: { name: donor.name, email: donor.email, contact: donor.phone },
      theme: { color: "#80b230" },
      handler: (response) => resolve(response),
      modal: { ondismiss: () => reject(Object.assign(new Error("Payment window closed."), { dismissed: true })) },
    });
    checkout.on("payment.failed", (response) => {
      reject(new Error(response?.error?.description || "Payment was not completed."));
    });
    checkout.open();
  }));
}

export async function startDonation(payload) {
  const response = await apiFetch("/api/payments/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Could not start this donation.");
  if (!data.configured) {
    // No gateway keys: let the donor walk through the demo checkout instead of landing on a pending page.
    const { status } = await openDemoCheckout(data.donation);
    if (status === "dismissed") throw Object.assign(new Error("Payment window closed."), { dismissed: true });
  } else {
    try {
      const confirmation = await openRazorpayCheckout({
        keyId: data.keyId,
        order: data.order,
        donor: { name: payload.donorName, email: payload.email, phone: payload.phone },
        description: payload.type === "monthly" ? "Monthly gift — first month" : "One-time donation",
      });
      const verified = await apiFetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(confirmation),
      });
      const verifiedData = await verified.json().catch(() => ({}));
      if (!verified.ok) throw new Error(verifiedData.error || "Payment could not be verified.");
    } catch (error) {
      if (!error.dismissed) throw error;
    }
  }
  return data.donation.id;
}
