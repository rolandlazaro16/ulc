import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forgot Password",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-xl font-bold">Reset your password</h1>
      <p className="mt-1 text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        Enter the email on your account. We will send you a link to choose a new
        password.
      </p>

      <form className="mt-6 space-y-4" action="#" method="post">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1 w-full rounded-lg border border-ulc-primary/20 bg-ulc-background px-3 py-2 text-sm focus:border-ulc-secondary focus:outline-none focus:ring-1 focus:ring-ulc-secondary dark:border-white/20 dark:bg-ulc-primary"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-ulc-secondary py-2.5 text-sm font-medium text-ulc-primary hover:brightness-110"
        >
          Send reset link
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ulc-primary/70 dark:text-ulc-background/70">
        Remember your password?{" "}
        <Link href="/login" className="font-medium text-ulc-secondary hover:underline">
          Sign in
        </Link>
      </p>
      <div className="mt-4 text-center">
        <ButtonLink href="/" variant="ghost" size="sm">
          Back to home
        </ButtonLink>
      </div>
    </>
  );
}
