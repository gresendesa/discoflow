import { readFile } from "node:fs/promises";
import { parse } from "dotenv";

export type EnvValues = Record<string, string | undefined>;

const PLACEHOLDER_PATTERN = /\$\{([A-Z0-9_]+)\}/g;

export async function loadEnvFile(path: string): Promise<EnvValues> {
  try {
    const content = await readFile(path, "utf8");
    return parse(content);
  } catch (error) {
    if (isNotFound(error)) {
      return {};
    }

    throw error;
  }
}

export function resolvePlaceholders<T>(
  value: T,
  env: EnvValues,
  source = "configuration"
): T {
  if (typeof value === "string") {
    return value.replace(PLACEHOLDER_PATTERN, (_match, name: string) => {
      const replacement = env[name] ?? process.env[name];

      if (!replacement) {
        throw new Error(`Missing required environment value "${name}" in ${source}.`);
      }

      return replacement;
    }) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolvePlaceholders(item, env, source)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        resolvePlaceholders(item, env, `${source}.${key}`)
      ])
    ) as T;
  }

  return value;
}

export function redactSecrets(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(redactSecrets);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => {
        if (/token|secret|password|key/i.test(key)) {
          return [key, "<redacted>"];
        }

        return [key, redactSecrets(item)];
      })
    );
  }

  return value;
}

function isNotFound(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "ENOENT"
  );
}
