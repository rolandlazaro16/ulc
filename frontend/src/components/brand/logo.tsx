import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { clsx } from "clsx";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  href?: string;
  className?: string;
};

const sizes = {
  sm: { img: 32, text: "text-sm" },
  md: { img: 40, text: "text-base" },
  lg: { img: 56, text: "text-lg" },
};

export function Logo({
  size = "md",
  showText = true,
  href = "/",
  className,
}: LogoProps) {
  const { img, text } = sizes[size];

  const content = (
    <span
      className={clsx(
        "inline-flex items-center gap-3",
        className,
      )}
    >
      {/* Replace /logo.svg with your official ULC logo asset */}
      <img
        src="/logo.svg"
        alt={`${BRAND.name} logo`}
        width={img}
        height={img}
        className="rounded-md object-contain"
      />
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className={clsx("font-semibold tracking-tight", text)}>
            {BRAND.shortName}
          </span>
          <span className="hidden text-xs text-ulc-secondary sm:block">
            {BRAND.tagline}
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ulc-secondary rounded-md">
      {content}
    </Link>
  );
}
