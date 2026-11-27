import { type BlockViewProps, str } from "../view-kit";

export function RichText({ block }: BlockViewProps) {
  return (
    <div
      className="app_content"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: sanitized by the api
      dangerouslySetInnerHTML={{
        __html: str(block.props.html) ?? "",
      }}
    />
  );
}
