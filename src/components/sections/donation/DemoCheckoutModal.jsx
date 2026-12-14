import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { apiFetch, inr } from "@/lib/api";
import { registerDemoCheckout } from "@/services/demoCheckout";

const METHODS = ["UPI", "Card", "Net Banking"];
const BANKS = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank"];
const EMPTY = { upi: "", card: "", expiry: "", cvv: "", bank: "" };

const inputClass =
  "mt-1 h-[44px] w-full rounded-[10px] border border-[#c2c2c2] px-4 text-[14px] text-[#232222] placeholder:text-[#9e9e9e] focus:outline-none focus:ring-1 focus:ring-green";

function Field({ label, error, ...props }) {
  return (
    <label className="block text-[13px] text-black">
      {label}
      <input {...props} className={inputClass} />
      {error ? <span className="text-[12px] text-red-600">{error}</span> : null}
    </label>
  );
}

function validate(method, values) {
  if (method === "UPI") {
    return /^[\w.-]+@\w+$/.test(values.upi) ? {} : { upi: "Enter a valid UPI ID (e.g. name@upi)" };
  }
  if (method === "Card") {
    const errors = {};
    if (values.card.replace(/\s/g, "").length !== 16) errors.card = "Enter 16-digit card number";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.expiry)) errors.expiry = "Use MM/YY";
    if (!/^\d{3}$/.test(values.cvv)) errors.cvv = "3 digits";
    return errors;
  }
  return values.bank ? {} : { bank: "Select a bank" };
}

async function post(path, body) {
  const response = await apiFetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "The payment could not be completed.");
  return data;
}

/** Demo checkout for a donation that already exists. Nothing is charged. */
function DemoCheckout({ donation, onFinish }) {
  const [method, setMethod] = useState(METHODS.includes(donation.method) ? donation.method : "UPI");
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [simulateFail, setSimulateFail] = useState(false);
  const [stage, setStage] = useState("form"); // form | processing | successful | failed
  const [failure, setFailure] = useState("");
  const [result, setResult] = useState(null);

  const busy = stage === "processing";
  const set = (key) => (event) => setValues((current) => ({ ...current, [key]: event.target.value }));
  const setMasked = (key, mask) => (event) => setValues((current) => ({ ...current, [key]: mask(event.target.value) }));

  async function pay(event) {
    event.preventDefault();
    const found = validate(method, values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStage("processing");
    setFailure("");
    try {
      const path = simulateFail ? "/api/payments/demo-fail" : "/api/payments/demo-confirm";
      const [data] = await Promise.all([
        post(path, { donationId: donation.id, method }),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      setResult(data.donation);
      setStage(simulateFail ? "failed" : "successful");
    } catch (error) {
      setFailure(error.message);
      setStage("form");
    }
  }

  const close = () => onFinish(stage === "successful" || stage === "failed" ? stage : "dismissed");

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      onClick={busy ? undefined : close}
    >
      <div className="max-h-[92vh] w-full max-w-[440px] overflow-y-auto rounded-[20px] bg-white p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
        {stage === "successful" || stage === "failed" ? (
          <div className="text-center">
            <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-[32px] text-white ${stage === "successful" ? "bg-green" : "bg-red-600"}`}>
              {stage === "successful" ? "✓" : "×"}
            </div>
            <h3 className="mt-4 text-[24px] font-medium">{stage === "successful" ? "Payment successful" : "Payment failed"}</h3>
            <p className="mt-1 text-[14px] text-[#666]">
              {stage === "successful"
                ? `Thank you, ${donation.donorName}. Your demo donation was recorded.`
                : `Your ${inr(donation.amount)} payment could not be completed. No money was charged.`}
            </p>
            <dl className="mt-5 space-y-2 rounded-[10px] bg-[#f1f1f1] p-4 text-left text-[14px]">
              <div className="flex justify-between"><dt>Amount</dt><dd className="font-medium">{inr(donation.amount)}</dd></div>
              <div className="flex justify-between"><dt>Method</dt><dd>{method}</dd></div>
              <div className="flex justify-between"><dt>Reference</dt><dd>{result?.transactionId || donation.orderReference}</dd></div>
            </dl>
            <p className="mt-3 text-[12px] text-[#999]">Demo mode: no real payment was made.</p>
            <button type="button" onClick={close} className="mt-5 inline-flex h-[44px] w-full items-center justify-center rounded-full gradient-orange text-white">
              Continue
            </button>
          </div>
        ) : (
          <form onSubmit={pay} noValidate>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-medium">Secure Checkout</h3>
                <p className="text-[13px] text-[#666]">
                  <span className="capitalize">{donation.type}</span> donation · <span className="font-medium text-green">{inr(donation.amount)}</span>
                </p>
              </div>
              <button type="button" onClick={close} disabled={busy} aria-label="Close" className="text-[24px] leading-none text-[#666]">×</button>
            </div>
            <p className="mt-2 rounded-md bg-[#fff6e5] px-3 py-1.5 text-[12px] text-[#8a5a00]">Demo mode — use any dummy details. Nothing is charged.</p>

            <label className="mt-3 flex items-center gap-2 text-[13px] text-[#555]">
              <input type="checkbox" checked={simulateFail} onChange={(event) => setSimulateFail(event.target.checked)} />
              Simulate a failed payment (demo)
            </label>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {METHODS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => { setMethod(item); setErrors({}); }}
                  className={`h-[40px] rounded-[8px] text-[14px] ${method === item ? "border-2 border-green bg-white font-medium" : "bg-[#e4e4e4]"}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              {method === "UPI" ? <Field label="UPI ID" placeholder="name@upi" value={values.upi} onChange={set("upi")} error={errors.upi} /> : null}
              {method === "Card" ? (
                <>
                  <Field
                    label="Card number"
                    placeholder="4111 1111 1111 1111"
                    inputMode="numeric"
                    maxLength={19}
                    value={values.card}
                    onChange={setMasked("card", (text) => text.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 "))}
                    error={errors.card}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Expiry" placeholder="MM/YY" maxLength={5} value={values.expiry} onChange={setMasked("expiry", (text) => text.replace(/[^\d/]/g, ""))} error={errors.expiry} />
                    <Field label="CVV" placeholder="123" type="password" inputMode="numeric" maxLength={3} value={values.cvv} onChange={setMasked("cvv", (text) => text.replace(/\D/g, ""))} error={errors.cvv} />
                  </div>
                </>
              ) : null}
              {method === "Net Banking" ? (
                <label className="block text-[13px] text-black">
                  Select bank
                  <select value={values.bank} onChange={set("bank")} className={inputClass}>
                    <option value="">Choose your bank</option>
                    {BANKS.map((bank) => <option key={bank}>{bank}</option>)}
                  </select>
                  {errors.bank ? <span className="text-[12px] text-red-600">{errors.bank}</span> : null}
                </label>
              ) : null}
            </div>

            {failure ? <p className="mt-3 text-[13px] text-red-600">{failure}</p> : null}
            <button type="submit" disabled={busy} className="mt-5 inline-flex h-[46px] w-full items-center justify-center rounded-full gradient-orange text-[16px] text-white disabled:opacity-70">
              {busy ? "Processing payment…" : `Pay ${inr(donation.amount)}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/** Mount once near the app root; opens the checkout whenever startDonation asks for it. */
export function DemoCheckoutHost() {
  const [request, setRequest] = useState(null);

  useEffect(() => registerDemoCheckout(setRequest), []);

  if (!request) return null;

  function finish(status) {
    request.resolve({ status });
    setRequest(null);
  }

  return createPortal(<DemoCheckout key={request.donation.id} donation={request.donation} onFinish={finish} />, document.body);
}
