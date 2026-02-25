"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

interface FormFields { name: string; email: string; password: string; confirm: string; }
interface FormErrors { name?: string; email?: string; password?: string; confirm?: string; form?: string; }

function validate(f: FormFields): FormErrors {
  const e: FormErrors = {};
  if (!f.name.trim()) e.name = "Name is required.";
  if (!f.email) e.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email.";
  if (!f.password) e.password = "Password is required.";
  else if (f.password.length < 8) e.password = "Min. 8 characters.";
  if (!f.confirm) e.confirm = "Please confirm your password.";
  else if (f.password !== f.confirm) e.confirm = "Passwords don't match.";
  return e;
}

const inputClass = (err?: string) =>
  `w-full rounded-[10px] border bg-[#0d0d0d] px-3.5 py-[11px] text-sm text-neutral-200 outline-none transition-all placeholder:text-neutral-700 focus:bg-[#0f0f0f] focus:ring-[3px] ${
    err
      ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
      : "border-neutral-800 focus:border-orange-500 focus:ring-orange-500/10"
  }`;

export function RegisterForm() {
  const router = useRouter();
  const [fields, setFields] = useState<FormFields>({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFields(p => ({ ...p, [name]: value }));
    setErrors(p => ({ ...p, [name]: undefined }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate(fields);
    if (Object.keys(v).length) { setErrors(v); return; }
    setLoading(true);
    setErrors({});
    try {
      await new Promise(r => setTimeout(r, 1400));
      router.push("/dashboard");
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const passwordStrength = (() => {
    const p = fields.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (p.length >= 12) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very strong"][passwordStrength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#84cc16", "#22c55e", "#10b981"][passwordStrength];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {errors.form && (
        <div className="rounded-[10px] border border-red-500/20 bg-red-500/5 px-4 py-3 text-[13px] text-red-400">
          {errors.form}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-[13px] font-medium text-neutral-500">Full name</label>
        <input id="name" name="name" type="text" placeholder="Alex Johnson" autoComplete="name"
          value={fields.name} onChange={handleChange} disabled={loading} className={inputClass(errors.name)} />
        {errors.name && <p className="text-[12px] text-red-400">{errors.name}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-[13px] font-medium text-neutral-500">Email address</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email"
          value={fields.email} onChange={handleChange} disabled={loading} className={inputClass(errors.email)} />
        {errors.email && <p className="text-[12px] text-red-400">{errors.email}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-[13px] font-medium text-neutral-500">Password</label>
        <div className="relative">
          <input id="password" name="password" type={showPw ? "text" : "password"} placeholder="Min. 8 characters" autoComplete="new-password"
            value={fields.password} onChange={handleChange} disabled={loading} className={`${inputClass(errors.password)} pr-11`} />
          <button type="button" onClick={() => setShowPw(v => !v)}
            className="absolute inset-y-0 right-3 flex items-center text-neutral-600 hover:text-neutral-400 transition-colors">
            {showPw ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>
        {fields.password.length > 0 && (
          <div className="flex items-center gap-2 mt-0.5">
            <div className="flex flex-1 gap-1">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300"
                  style={{ backgroundColor: i <= passwordStrength ? strengthColor : "#1f1f1f" }} />
              ))}
            </div>
            {strengthLabel && <span className="text-[11px] font-medium" style={{ color: strengthColor }}>{strengthLabel}</span>}
          </div>
        )}
        {errors.password && <p className="text-[12px] text-red-400">{errors.password}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm" className="text-[13px] font-medium text-neutral-500">Confirm password</label>
        <div className="relative">
          <input id="confirm" name="confirm" type={showConfirm ? "text" : "password"} placeholder="Repeat your password" autoComplete="new-password"
            value={fields.confirm} onChange={handleChange} disabled={loading} className={`${inputClass(errors.confirm)} pr-11`} />
          <button type="button" onClick={() => setShowConfirm(v => !v)}
            className="absolute inset-y-0 right-3 flex items-center text-neutral-600 hover:text-neutral-400 transition-colors">
            {showConfirm ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>
        {errors.confirm && <p className="text-[12px] text-red-400">{errors.confirm}</p>}
      </div>

      <button type="submit" disabled={loading}
        className="mt-1 flex w-full items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-[11px] text-sm font-semibold text-white shadow-[0_4px_20px_rgba(249,115,22,0.25)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]">
        {loading ? (
          <><span className="h-[14px] w-[14px] rounded-full border-2 border-white/30 border-t-white animate-spin" />Creating account…</>
        ) : (
          <>Create account <ArrowRight size={15} /></>
        )}
      </button>
    </form>
  );
}