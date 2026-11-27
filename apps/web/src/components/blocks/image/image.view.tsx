import { type BlockViewProps, fileUrl, str } from "../view-kit";

export function Image({ block }: BlockViewProps) {
  const p = block.props;
  return (
    <figure>
      <img
        src={fileUrl(String(p.assetKey))}
        alt={str(p.alt) ?? ""}
        loading="lazy"
        className="w-full rounded-lg"
      />
      {str(p.caption) && (
        <figcaption className="mt-2 text-center text-sm text-muted-foreground">
          {str(p.caption)}
        </figcaption>
      )}
    </figure>
  );
}
