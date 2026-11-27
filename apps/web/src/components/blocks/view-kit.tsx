import { Button } from "@packages/ui/components/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  CreditCard,
  Gift,
  Globe,
  Headphones,
  Heart,
  Leaf,
  Lock,
  type LucideIcon,
  Package,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { createContext } from "react";
import type { Block } from "@/lib/types";
import { withBase } from "@/lib/url";

// Helpers shared by the blocks' site views (<type>/<type>.view.tsx). Props
// are checked by the api (pages/domain/block-types.ts); views only read them.
// Site only: never import from a form.

export type Props = Record<string, unknown>;
export type BlockViewProps = {
  block: Block;
};
export type CtaLink = {
  label: string;
  href: string;
};

export const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
export const items = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);
export const fileUrl = (key: string) => withBase(`/serve/${key}`);

// The site's width, for bands that span the screen but keep their content in
export const INNER = "mx-auto w-full max-w-6xl px-4";

// Mirrors BLOCK_ICONS in the api
export const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  zap: Zap,
  shield: Shield,
  truck: Truck,
  heart: Heart,
  star: Star,
  globe: Globe,
  lock: Lock,
  gift: Gift,
  leaf: Leaf,
  clock: Clock,
  chart: BarChart3,
  users: Users,
  headphones: Headphones,
  package: Package,
  "credit-card": CreditCard,
  check: Check,
  rocket: Rocket,
};

// True when <BlockList> renders the block edge to edge (full-width
// templates): bands drop their rounded card edges and keep their content in
// the site's width themselves
export const BleedContext = createContext(false);

// Blocks drawn as edge-to-edge bands on full-width templates
export function bleeds(type: string, props: Props): boolean {
  if (type === "hero") {
    return str(props.variant) !== "split";
  }
  return (
    type === "stats" ||
    type === "callToAction" ||
    type === "imageTiles" ||
    type === "testimonials" ||
    type === "mediaText"
  );
}

export function CtaButton({
  cta,
  variant = "default",
  arrow = false,
  className,
}: {
  cta: CtaLink | undefined;
  variant?: "default" | "outline" | "secondary";
  // A trailing arrow that nudges on hover (the main action)
  arrow?: boolean;
  className?: string;
}) {
  if (!cta) {
    return null;
  }
  const label = (
    <>
      {cta.label}
      {arrow && (
        <ArrowRight className="transition-transform group-hover/cta:translate-x-0.5" />
      )}
    </>
  );
  return (
    <Button
      asChild
      size="lg"
      variant={variant}
      className={`group/cta h-11 rounded-full px-6 text-base ${className ?? ""}`}
    >
      {cta.href.startsWith("/") ? (
        <Link to={cta.href}>{label}</Link>
      ) : (
        <a href={cta.href}>{label}</a>
      )}
    </Button>
  );
}

// Soft blurred color blobs behind a section (decoration only)
export function Glow({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 rounded-full blur-3xl ${className}`}
    />
  );
}

export function SectionHeading({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  if (!title && !subtitle) {
    return null;
  }
  return (
    <div className="mb-10 max-w-2xl">
      {title && (
        <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-3 text-pretty text-lg text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}
