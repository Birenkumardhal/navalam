import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const ToastContext = createContext(null);
const ConfirmContext = createContext(null);

export function useToast() {
  return useContext(ToastContext);
}

export function useConfirm() {
  return useContext(ConfirmContext);
}

export function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [prompt, setPrompt] = useState(null);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id));
    }, 220);
  }, []);

  const push = useCallback((tone, message) => {
    const id = idRef.current + 1;
    idRef.current = id;
    setToasts((current) => [...current, { id, tone, message, leaving: false }]);
    window.setTimeout(() => dismiss(id), 4200);
  }, [dismiss]);

  const toast = useMemo(() => ({
    success: (message) => push("success", message),
    error: (message) => push("error", message),
    warning: (message) => push("warning", message),
  }), [push]);

  const confirm = useCallback((message) => new Promise((resolve) => {
    setPrompt({ message, resolve });
  }), []);

  function closeConfirm(accepted) {
    prompt?.resolve(accepted);
    setPrompt(null);
  }

  useEffect(() => {
    if (!prompt) return undefined;
    function onKey(event) {
      if (event.key === "Escape") closeConfirm(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prompt]);

  return (
    <ToastContext.Provider value={toast}>
      <ConfirmContext.Provider value={confirm}>
        {children}
        <div className="pointer-events-none fixed right-4 top-4 z-[90] flex w-[min(100%-2rem,22rem)] flex-col gap-2">
          {toasts.map((item) => (
            <div key={item.id} role="status" className={`admin-toast pointer-events-auto ${item.leaving ? "admin-toast-out" : ""} ${item.tone === "error" ? "border-[#f3c3bd] bg-[#fff6f4]" : item.tone === "warning" ? "border-[#f3dfb0] bg-[#fffaf0]" : "border-[#d7e7b8] bg-[#f7fbea]"}`}>
              <p className="text-sm font-medium text-[#142017]">{item.message}</p>
              <button type="button" className="text-xs text-[#667085]" onClick={() => dismiss(item.id)}>Dismiss</button>
            </div>
          ))}
        </div>
        {prompt ? (
          <div className="fixed inset-0 z-[100] grid place-items-center bg-[#142017]/45 p-4" role="presentation" onClick={() => closeConfirm(false)}>
            <div role="dialog" aria-modal="true" aria-labelledby="confirm-title" className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-[0_24px_60px_rgba(20,32,23,0.18)]" onClick={(event) => event.stopPropagation()}>
              <h2 id="confirm-title" className="font-[family-name:var(--font-poppins)] text-xl text-[#142017]">Please confirm</h2>
              <p className="mt-2 text-sm leading-6 text-[#667085]">{prompt.message}</p>
              <div className="mt-5 flex justify-end gap-2">
                <button type="button" className="h-10 rounded-full border border-[#e4dfd4] px-4 text-sm" onClick={() => closeConfirm(false)} autoFocus>Cancel</button>
                <button type="button" className="h-10 rounded-full bg-[#b42318] px-4 text-sm text-white" onClick={() => closeConfirm(true)}>Delete</button>
              </div>
            </div>
          </div>
        ) : null}
      </ConfirmContext.Provider>
    </ToastContext.Provider>
  );
}
