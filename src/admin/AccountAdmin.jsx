import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { useToast } from "@/admin/feedback";
import { useAdmin } from "@/admin/context";
import { ErrorNote, FormCard, SaveButton, fieldClass } from "@/admin/ui";

export function ProfilePage() {
  const { user } = useAdmin();
  return (
    <div className="mx-auto max-w-3xl">
      <FormCard>
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="text-[#8a8478]">Name</dt><dd className="mt-1 font-medium text-[#142017]">{user.name}</dd></div>
          <div><dt className="text-[#8a8478]">Email</dt><dd className="mt-1 font-medium text-[#142017]">{user.email}</dd></div>
          <div><dt className="text-[#8a8478]">Role</dt><dd className="mt-1 font-medium capitalize text-[#142017]">{user.role.replaceAll("_", " ")}</dd></div>
        </dl>
      </FormCard>
    </div>
  );
}

export function AccountSettingsPage() {
  const { user, setUser } = useAdmin();
  const toast = useToast();
  const [name, setName] = useState(user.name);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => setName(user.name), [user.name]);

  async function onSubmit(event) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const data = await api("/api/admin/profile", { method: "PATCH", body: JSON.stringify({ name }) });
      setUser(data.user);
      toast.success("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl">
      <FormCard>
        <label className="block text-sm font-medium">Name<input required value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} /></label>
        <label className="block text-sm font-medium">Email<input value={user.email} readOnly className={`${fieldClass} text-[#8a8478]`} /></label>
        <ErrorNote>{error}</ErrorNote>
        <SaveButton pending={pending}>Save account</SaveButton>
      </FormCard>
    </form>
  );
}

export function PasswordPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    const confirm = String(form.get("confirm") || "");
    if (password !== confirm) {
      setError("The new passwords do not match.");
      toast.warning("The new passwords do not match.");
      return;
    }
    setPending(true);
    setError("");
    try {
      await api("/api/admin/password", {
        method: "POST",
        body: JSON.stringify({ currentPassword: form.get("currentPassword"), password }),
      });
      toast.success("Password updated successfully!");
      event.currentTarget.reset();
      navigate("/admin");
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl">
      <FormCard>
        <label className="block text-sm font-medium">Current password<input required type="password" name="currentPassword" autoComplete="current-password" className={fieldClass} /></label>
        <label className="block text-sm font-medium">New password<input required type="password" name="password" minLength={8} autoComplete="new-password" className={fieldClass} /></label>
        <label className="block text-sm font-medium">Confirm new password<input required type="password" name="confirm" minLength={8} autoComplete="new-password" className={fieldClass} /></label>
        <ErrorNote>{error}</ErrorNote>
        <SaveButton pending={pending}>Update password</SaveButton>
      </FormCard>
    </form>
  );
}
