import { fileUrl, items, type Props, str } from "../view-kit";

export function Logos({ props: p }: { props: Props }) {
  return (
    <div>
      {str(p.title) && (
        <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
          {str(p.title)}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {items<string>(p.assetKeys).map((k) => (
          <img
            key={k}
            src={fileUrl(k)}
            alt=""
            loading="lazy"
            className="h-8 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10"
          />
        ))}
      </div>
    </div>
  );
}
