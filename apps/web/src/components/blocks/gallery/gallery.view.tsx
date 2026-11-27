import { type BlockViewProps, fileUrl, items } from "../view-kit";

export function Gallery({ block }: BlockViewProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {items<string>(block.props.assetKeys).map((k) => (
        <img
          key={k}
          src={fileUrl(k)}
          alt=""
          loading="lazy"
          className="aspect-square w-full rounded-md object-cover"
        />
      ))}
    </div>
  );
}
