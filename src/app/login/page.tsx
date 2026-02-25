import { Metadata } from "next";
import { Logo } from "@/src/components/ui/logo";
import { LoginForm } from "./loginForm";

export const metadata: Metadata = {
  title: "Sign in — MerchantPulse",
  description: "Sign in to your MerchantPulse dashboard.",
};

const STATS = [
  { value: "12k+", label: "Merchants" },
  { value: "$2.4M", label: "Tracked daily" },
  { value: "99.9%", label: "Uptime" },
] as const;

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      <aside className="relative hidden min-w-[420px] max-w-[520px] flex-1 flex-col justify-between overflow-hidden border-r border-neutral-900 bg-[#0d0d0d] p-12 lg:flex">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-24 -top-24 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.08)_0%,transparent_70%)]" />
        <Logo />
        <div className="relative animate-slide-up">
          <span className="mb-5 inline-block rounded border border-brand-500/25 bg-brand-500/6 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-500">
            Analytics Dashboard
          </span>
          <h1 className="mb-5 text-[38px] font-bold leading-[1.1] tracking-[-0.03em] text-neutral-100">
            Your store&rsquo;s<br />
            <span className="text-brand-500">pulse</span>, at a glance.
          </h1>
          <p className="max-w-[300px] text-[15px] leading-[1.7] text-neutral-600">
            Revenue trends, order insights, and customer data — built for small merchants who move fast.
          </p>
          <div className="mt-12 flex gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-[22px] font-bold tracking-[-0.02em] text-neutral-100">{value}</p>
                <p className="mt-0.5 text-[12px] text-neutral-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-[12px] text-neutral-800">© 2025 MerchantPulse · Privacy · Terms</p>
      </aside>

      <main className="flex flex-1 items-center justify-center bg-[#0a0a0a] px-6 py-12">
        <div className="w-full max-w-[380px] animate-slide-up">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <div className="mb-9">
            <h2 className="mb-2 text-[26px] font-bold tracking-[-0.03em] text-neutral-100">Welcome back</h2>
            <p className="text-sm text-neutral-600">
              Don&rsquo;t have an account?{" "}
              <a href="/register" className="font-medium text-brand-500 transition-opacity hover:opacity-80">Sign up free</a>
            </p>
          </div>
          <LoginForm />
          <p className="mt-7 text-center text-[11.5px] leading-relaxed text-neutral-800">
            By signing in you agree to our{" "}
            <a href="/terms" className="underline hover:text-neutral-600 transition-colors">Terms</a>{" "}and{" "}
            <a href="/privacy" className="underline hover:text-neutral-600 transition-colors">Privacy Policy</a>.
          </p>
        </div>
      </main>
    </div>
  );
}