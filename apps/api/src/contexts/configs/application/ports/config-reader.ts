// Reads every stored setting, secrets decrypted. The table is small (one row
// per set key), so every read loads all of it. Implemented in
// infrastructure, which knows how sealed values are stored.
export interface StoredConfig {
  key: string;
  value: unknown;
  updatedAt: string;
}

export interface ConfigReader {
  // Rows for keys removed from the registry are left out
  loadAll(): Promise<StoredConfig[]>;
}

export const CONFIG_READER = Symbol("CONFIG_READER");
