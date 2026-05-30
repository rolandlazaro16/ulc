import { ButtonLink } from "@/components/ui/button";
import { BRAND } from "@/lib/brand";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl bg-ulc-muted p-8 dark:bg-white/5 md:p-12">
        <h2 className="text-2xl font-bold">Get in Touch</h2>
        <p className="mt-2 max-w-xl text-ulc-primary/80 dark:text-ulc-background/80">
          Questions about membership, book requests, or Tuesday sessions? Reach out
          to the {BRAND.shortName} team.
        </p>
        <p className="mt-4 text-sm">
          Email:{" "}
          <a
            href="mailto:contact@unitylearnersclub.org"
            className="font-medium text-ulc-secondary hover:underline"
          >
            contact@unitylearnersclub.org
          </a>
        </p>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="border-y border-ulc-secondary/30 bg-ulc-primary py-16 text-center text-ulc-background">
      <h2 className="text-2xl font-bold sm:text-3xl">Ready to grow with us?</h2>
      <p className="mx-auto mt-3 max-w-lg text-ulc-background/80">
        Join {BRAND.name} and participate in weekly reading, discussions, and a
        supportive learning community.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/register" size="lg">
          Join Club
        </ButtonLink>
        <ButtonLink href="/login" variant="outline" size="lg" className="border-ulc-background text-ulc-background hover:bg-ulc-background/10">
          Sign In
        </ButtonLink>
      </div>
    </section>
  );
}
