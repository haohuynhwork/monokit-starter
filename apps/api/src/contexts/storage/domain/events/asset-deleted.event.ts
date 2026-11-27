import type { RequestMeta } from "../../../../common/domain/actor.js";

// Raised after an asset (and, for a folder, everything inside it) is deleted
export class AssetDeletedEvent {
  constructor(
    readonly assetId: bigint,
    readonly filename: string,
    // null for the system, e.g. a replaced avatar
    readonly actorId: bigint | null,
    // Request context, for audit
    readonly meta?: RequestMeta,
  ) {}
}
