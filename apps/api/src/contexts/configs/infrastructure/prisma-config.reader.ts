import { Inject, Injectable } from "@nestjs/common";
import { type Db, InjectDb } from "@packages/nest";
import type {
  ConfigReader,
  StoredConfig,
} from "../application/ports/config-reader.js";
import { CONFIG_CIPHER, type ConfigCipher } from "../domain/config-cipher.js";
import { isConfigKey } from "../domain/config-keys.js";
import { unseal } from "./sealed-value.js";

@Injectable()
export class PrismaConfigReader implements ConfigReader {
  constructor(
    @InjectDb() private readonly db: Db,
    @Inject(CONFIG_CIPHER) private readonly cipher: ConfigCipher,
  ) {}

  async loadAll(): Promise<StoredConfig[]> {
    const rows = await this.db.orm.public.Config.select(
      "key",
      "value",
      "updatedAt",
    ).all();
    return rows
      .filter((r) => isConfigKey(r.key))
      .map((r) => ({
        key: r.key,
        value: unseal(this.cipher, r.key, r.value),
        updatedAt: r.updatedAt,
      }));
  }
}
