import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { parse as parseYaml } from "yaml";
import { loadEnvFile, resolvePlaceholders, type EnvValues } from "./env.js";
import {
  apiConfigSchema,
  botConfigSchema,
  runtimeConfigSchema,
  type RuntimeConfig
} from "./schema.js";

export interface BuildConfigOptions {
  cwd?: string;
  botConfigPath?: string;
  apiConfigPath?: string;
  envPath?: string;
  outFile?: string;
  env?: EnvValues;
  write?: boolean;
}

export interface BuildConfigResult {
  config: RuntimeConfig;
  outFile?: string;
}

export async function buildConfig(
  options: BuildConfigOptions = {}
): Promise<BuildConfigResult> {
  const cwd = options.cwd ?? process.cwd();
  const envPath = resolve(cwd, options.envPath ?? ".env");
  const fileEnv = await loadEnvFile(envPath);
  const env = { ...fileEnv, ...options.env };
  const botPath = resolve(cwd, options.botConfigPath ?? "discoflow.yaml");
  const apiPath = resolve(cwd, options.apiConfigPath ?? "apis.yaml");

  const botYaml = await readYamlFile(botPath);
  const apiYaml = await readYamlFile(apiPath);
  const resolvedBot = resolvePlaceholders(botYaml, env, "discoflow.yaml");
  const resolvedApi = resolvePlaceholders(apiYaml, env, "apis.yaml");
  const config = runtimeConfigSchema.parse({
    bot: botConfigSchema.parse(resolvedBot),
    api: apiConfigSchema.parse(resolvedApi)
  });

  if (options.write) {
    const outFile = resolve(cwd, options.outFile ?? ".discoflow/runtime-config.json");
    const tempFile = `${outFile}.tmp`;
    await mkdir(dirname(outFile), { recursive: true });
    await writeFile(tempFile, JSON.stringify(config, null, 2), "utf8");
    await rename(tempFile, outFile);
    return { config, outFile };
  }

  return { config };
}

export async function loadBuiltConfig(
  cwd = process.cwd(),
  outFile = ".discoflow/runtime-config.json"
): Promise<RuntimeConfig> {
  const content = await readFile(resolve(cwd, outFile), "utf8");
  return runtimeConfigSchema.parse(JSON.parse(content));
}

async function readYamlFile(path: string): Promise<unknown> {
  const content = await readFile(path, "utf8");
  return parseYaml(content);
}

export function defaultRuntimeConfigPath(cwd = process.cwd()): string {
  return join(cwd, ".discoflow", "runtime-config.json");
}
