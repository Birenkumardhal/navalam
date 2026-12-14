import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Link from "@/components/ui/Link";
import { api, formatDate, inr } from "@/lib/api";
import { Loader } from "@/components/ui/Loader";

export const pageMeta = {
  title: "Thank You | Navalam Foundation",
  description: "Your donation to Navalam Foundation is confirmed.",
};

export default function DonationThankYouPage() {
  const [params] = useSearchParams();
  const [donation, setDonation] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const id = params.get("id");
    if (!id) {
      setMissing(true);
      return;
    }
    api(`/api/donations/${id}/receipt`)
      .then((data) => setDonation(data.donation))
      .catch(() => setMissing(true));
  }, [params]);

  return (
    <main className="overflow-x-hidden bg-[#fafafa]">
      <section className="mx-auto max-w-[720px] px-6 py-16 text-center sm:px-8 lg:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#80b230]">
          {donation?.status === "successful" ? "Donation confirmed" : donation?.status === "pending" ? "Payment pending" : "Donation update"}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-poppins)] text-4xl text-[#232222] lg:text-5xl">Thank you{donation ? `, ${donation.donorName}` : ""}.</h1>
        {!donation && !missing ? <Loader label="Checking your donation…" /> : null}
        {missing ? <p className="mt-4 text-[#555]">We could not find that donation confirmation.</p> : null}
        {donation?.status === "pending" ? (
          <p className="mx-auto mt-4 max-w-md text-[#555]">
            This gift is not confirmed yet. It becomes successful only after Razorpay verifies the payment. You can also transfer using the <Link href="/donate/bank-details" className="text-[#3f6212] underline">bank details</Link>.
          </p>
        ) : null}
        {donation?.status === "failed" ? <p className="mx-auto mt-4 max-w-md text-[#555]">The payment was not completed. You can try again from the donate page.</p> : null}
        {donation ? (
          <div className="mx-auto mt-8 max-w-md rounded-3xl bg-white p-6 text-left shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
            <p className="font-[family-name:var(--font-poppins)] text-3xl text-[#142017]">{inr(donation.amount)}</p>
            <p className="mt-1 capitalize text-sm text-[#667085]">{donation.type} · {donation.method}</p>
            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-[#667085]">Status</dt><dd className="capitalize">{donation.status}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[#667085]">Transaction</dt><dd>{donation.transactionId}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-[#667085]">Date</dt><dd>{formatDate(donation.paidAt || donation.createdAt)}</dd></div>
              {donation.cause ? <div className="flex justify-between gap-4"><dt className="text-[#667085]">Cause</dt><dd>{donation.cause.title}</dd></div> : null}
            </dl>
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-11 items-center rounded-full bg-[#142017] px-6 text-sm text-white">Back home</Link>
          <Link href="/donate" className="inline-flex h-11 items-center rounded-full border border-[#d9e0db] px-6 text-sm">Give again</Link>
        </div>
      </section>
    </main>
  );
}
