import { Inject } from "@nestjs/common";
import { type IQueryHandler, QueryHandler } from "@nestjs/cqrs";
import { maskSecrets } from "../../domain/config.js";
import {
  CONFIG_KEYS,
  type ConfigValues,
  defaults,
} from "../../domain/config-keys.js";
import {
  CONFIG_READER,
  type ConfigReader,
  type StoredConfig,
} from "../ports/config-reader.js";
import { GetConfigQuery } from "./get-config.query.js";
import { GetPublicConfigsQuery } from "./get-public-configs.query.js";
import { type ConfigView, ListConfigsQuery } from "./list-configs.query.js";

@QueryHandler(GetConfigQuery)
export class GetConfigHandler implements IQueryHandler<GetConfigQuery> {
  constructor(@Inject(CONFIG_READER) private readonly configs: ConfigReader) {}

  // Secrets included: for the api's own use, never sent as is
  async execute(): Promise<ConfigValues> {
    const values: Record<string, unknown> = defaults();
    for (const row of await this.configs.loadAll()) {
      values[row.key] = row.value;
    }
    return values as ConfigValues;
  }
}

@QueryHandler(GetPublicConfigsQuery)
export class GetPublicConfigsHandler
  implements IQueryHandler<GetPublicConfigsQuery>
{
  constructor(private readonly config: GetConfigHandler) {}

  async execute(): Promise<Record<string, unknown>> {
    const values = await this.config.execute();
    return Object.fromEntries(
      Object.entries(values).filter(
        ([k]) => CONFIG_KEYS[k as keyof typeof CONFIG_KEYS].public,
      ),
    );
  }
}

@QueryHandler(ListConfigsQuery)
export class ListConfigsHandler implements IQueryHandler<ListConfigsQuery> {
  constructor(@Inject(CONFIG_READER) private readonly configs: ConfigReader) {}

  async execute(): Promise<ConfigView[]> {
    const rows = new Map<string, StoredConfig>(
      (await this.configs.loadAll()).map((r) => [
        r.key,
        r,
      ]),
    );
    return Object.entries(CONFIG_KEYS).map(([key, spec]) => {
      const row = rows.get(key);
      const { value, secretsSet } = maskSecrets(
        key as keyof typeof CONFIG_KEYS,
        row ? row.value : spec.default,
      );
      return {
        key,
        label: spec.label,
        value,
        secretsSet,
        default: spec.default,
        isSet: !!row,
        public: spec.public,
        updatedAt: row?.updatedAt ?? null,
      };
    });
  }
}
