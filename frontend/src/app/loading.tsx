import { BRAND } from "@/lib/brand";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ulc-primary text-ulc-background">
      <img
        src="/logo.svg"
        alt={`${BRAND.name} logo`}
        width={72}
        height={72}
        className="animate-pulse rounded-lg"
      />
      <p className="mt-4 text-sm text-ulc-secondary">{BRAND.tagline}</p>
      <div className="mt-6 h-1 w-32 overflow-hidden rounded-full bg-ulc-background/20">
        <div className="h-full w-1/2 animate-[shimmer_1.2s_ease-in-out_infinite] rounded-full bg-ulc-secondary" />
      </div>
    </div>
  );
}
