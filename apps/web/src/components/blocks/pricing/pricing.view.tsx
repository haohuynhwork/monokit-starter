import { Check } from "lucide-react";
import {
  CtaButton,
  type CtaLink,
  items,
  type Props,
  SectionHeading,
  str,
} from "../view-kit";

export function Pricing({ props: p }: { props: Props }) {
  const plans = items<{
    name: string;
    price: string;
    period?: string;
    description?: string;
    features: string[];
    cta?: CtaLink;
    highlighted?: boolean;
  }>(p.plans);
  return (
    <div>
      <SectionHeading title={str(p.title)} subtitle={str(p.subtitle)} />
      <div
        className={`mx-auto grid gap-6 ${plans.length >= 3 ? "lg:grid-cols-3" : ""} ${plans.length === 4 ? "lg:grid-cols-4" : ""} ${plans.length === 2 ? "max-w-3xl md:grid-cols-2" : ""} ${plans.length === 1 ? "max-w-md" : ""}`}
      >
        {plans.map((plan, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: plans have no ids
            key={i}
            className={`relative flex flex-col gap-5 rounded-xl border bg-card p-6 ${plan.highlighted ? "border-primary shadow-lg ring-1 ring-primary" : ""}`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                Popular
              </span>
            )}
            <div>
              <h3 className="font-semibold">{plan.name}</h3>
              {plan.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              )}
            </div>
            <p className="flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight">
                {plan.price}
              </span>
              {plan.period && (
                <span className="text-sm text-muted-foreground">
                  {plan.period}
                </span>
              )}
            </p>
            <ul className="flex flex-1 flex-col gap-2 text-sm">
              {plan.features.map((f, j) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: features have no ids
                <li key={j} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <CtaButton
              cta={plan.cta}
              variant={plan.highlighted ? "default" : "outline"}
              className="w-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
