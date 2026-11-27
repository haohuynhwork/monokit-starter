import type { RequestMeta } from "../../../../common/domain/actor.js";
import type { AssetVisibility } from "../asset.js";

// Raised when an asset turns public or private
export class AssetVisibilityChangedEvent {
  constructor(
    readonly assetId: bigint,
    readonly filename: string,
    readonly from: AssetVisibility,
    readonly to: AssetVisibility,
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
