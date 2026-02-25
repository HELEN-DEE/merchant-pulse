import type { Metadata } from "next";
import { Logo } from "@/src/components/ui/logo";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create account — MerchantPulse",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6 py-16">
      <div className="w-full max-w-[400px] animate-slide-up">
        <div className="mb-8">
          <Logo />
        </div>

        <div className="mb-8">
          <h2 className="mb-2 text-[26px] font-bold tracking-[-0.03em] text-neutral-100">
            Create your account
          </h2>
          <p className="text-sm text-neutral-600">
            Already have one?{" "}
            <a href="/login" className="font-medium text-orange-500 transition-opacity hover:opacity-80">
              Sign in
            </a>
          </p>
        </div>

        <RegisterForm />

        <p className="mt-7 text-center text-[11.5px] leading-relaxed text-neutral-800">
          By creating an account you agree to our{" "}
          <a href="/terms" className="underline hover:text-neutral-600 transition-colors">Terms</a>{" "}and{" "}
          <a href="/privacy" className="underline hover:text-neutral-600 transition-colors">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}