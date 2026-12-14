/**
 * Bridge between the payment service and the demo checkout dialog.
 * <DemoCheckoutHost /> registers itself once; startDonation() asks it to open
 * a checkout and waits for the donor to finish or close it.
 */
let host = null;

export function registerDemoCheckout(open) {
  host = open;
  return () => {
    if (host === open) host = null;
  };
}

/** Resolves with { status: "successful" | "failed" | "dismissed" }. */
export function openDemoCheckout(donation) {
  return new Promise((resolve) => {
    if (!host) {
      resolve({ status: "dismissed" });
      return;
    }
    host({ donation, resolve });
  });
}
