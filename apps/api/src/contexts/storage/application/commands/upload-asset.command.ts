import { Command } from "@nestjs/cqrs";
import type { Actor, AssetVisibility } from "../../domain/asset.js";
import type { FilePolicyName } from "../../domain/file-policy.js";

export type { FilePolicyName };

// Stores a file in a folder (null: the root) and returns the new asset's id
export class UploadAssetCommand extends Command<bigint> {
  constructor(
    readonly content: Buffer,
    readonly filename: string,
    // What the file may be: "avatar" (small web images) or "library"
    readonly policy: FilePolicyName,
    readonly visibility: AssetVisibility,
    readonly actor: Actor,
    readonly parentId: bigint | null = null,
  ) {
    super();
  }
}
