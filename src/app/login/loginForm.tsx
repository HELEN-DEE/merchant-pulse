"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );
}

interface FormFields { email: string; password: string; remember: boolean; }
interface FormErrors { email?: string; password?: string; form?: string; }

function validate(f: FormFields): FormErrors {
  const e: FormErrors = {};
  if (!f.email) e.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email.";
  if (!f.password) e.password = "Password is required.";
  else if (f.password.length < 6) e.password = "Min. 6 characters.";
  return e;
}

const inputClass = (err?: string) =>
  `w-full rounded-[10px] border bg-[#0d0d0d] px-3.5 py-[11px] text-sm text-neutral-200 outline-none transition-all placeholder:text-neutral-700 focus:bg-[#0f0f0f] focus:ring-[3px] ${
    err
      ? "border-red-500/60 focus:border-red-500 focus:ring-red-500/10"
      : "border-neutral-800 focus:border-orange-500 focus:ring-orange-500/10"
  }`;

export function LoginForm() {
  const router = useRouter();
  const [fields, setFields] = useState<FormFields>({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFields(p => ({ ...p, [name]: type === "checkbox" ? checked : value }));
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
      if (fields.email !== "demo@merchantpulse.io") throw new Error("Invalid email or password.");
      router.push("/dashboard");
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "Something went wrong." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <button
        type="button"
        className="flex w-full items-center justify-center gap-2.5 rounded-[10px] border border-neutral-800 bg-[#111] px-4 py-[11px] text-sm font-medium text-neutral-300 transition-colors hover:border-neutral-700 hover:bg-[#161616]"
      >
        <GoogleIcon /> Continue with Google
      </button>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-neutral-900" />
        <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-700">or</span>
        <div className="h-px flex-1 bg-neutral-900" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {errors.form && (
          <div className="rounded-[10px] border border-red-500/20 bg-red-500/5 px-4 py-3 text-[13px] text-red-400">
            {errors.form}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[13px] font-medium text-neutral-500">Email address</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email"
            value={fields.email} onChange={handleChange} disabled={loading} className={inputClass(errors.email)} />
          {errors.email && <p className="text-[12px] text-red-400">{errors.email}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-[13px] font-medium text-neutral-500">Password</label>
            <a href="/forgot-password" className="text-[12px] text-orange-500/80 hover:opacity-100 transition-opacity">Forgot password?</a>
          </div>
          <div className="relative">
            <input id="password" name="password" type={showPw ? "text" : "password"} placeholder="••••••••" autoComplete="current-password"
              value={fields.password} onChange={handleChange} disabled={loading}
              className={`${inputClass(errors.password)} pr-11`} />
            <button type="button" onClick={() => setShowPw(v => !v)}
              className="absolute inset-y-0 right-3 flex items-center text-neutral-600 hover:text-neutral-400 transition-colors">
              {showPw ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-[12px] text-red-400">{errors.password}</p>}
        </div>

        <label className="flex cursor-pointer items-center gap-2.5">
          <input type="checkbox" name="remember" checked={fields.remember} onChange={handleChange}
            className="h-[14px] w-[14px] cursor-pointer accent-orange-500" />
          <span className="text-[13px] text-neutral-600">Remember me for 30 days</span>
        </label>

        <button type="submit" disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-[11px] text-sm font-semibold text-white shadow-[0_4px_20px_rgba(249,115,22,0.25)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98]">
          {loading ? (
            <><span className="h-[14px] w-[14px] rounded-full border-2 border-white/30 border-t-white animate-spin" />Signing in…</>
          ) : (
            <>Sign in to dashboard <ArrowRight size={15} /></>
          )}
        </button>
      </form>

      <p className="rounded-[8px] bg-neutral-900/60 px-3.5 py-2.5 text-[12px] text-neutral-600">
        <span className="font-medium text-neutral-500">Demo: </span>
        use <code className="rounded bg-neutral-800 px-1 py-0.5 text-[11px] text-neutral-400">demo@merchantpulse.io</code> with any password.
      </p>
    </div>
  );
}