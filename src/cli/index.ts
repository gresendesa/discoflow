#!/usr/bin/env node
import { buildConfig } from "../config/index.js";
import { redactSecrets } from "../config/env.js";
import {
  scaffoldComponent,
  scaffoldProject,
  type ComponentKind
} from "./scaffold.js";

const COMPONENT_KINDS = new Set(["page", "middleware", "sender", "api"]);

async function main(argv: string[]): Promise<void> {
  const [command, ...rest] = argv;
  const flags = parseFlags(rest);

  try {
    if (!command || command === "help" || flags.help) {
      printHelp();
      return;
    }

    if (command === "new") {
      const projectName = flags.positionals[0];
      requireArg(projectName, "Project name is required.");
      const result = await scaffoldProject(projectName, flags);
      printScaffoldResult(result.files, result.dryRun);
      return;
    }

    if (command === "generate") {
      const [kind, name] = flags.positionals;
      requireArg(kind, "Generator kind is required.");
      requireArg(name, "Component name is required.");

      if (!COMPONENT_KINDS.has(kind)) {
        throw new Error(`Unknown generator "${kind}".`);
      }

      const result = await scaffoldComponent(kind as ComponentKind, name, flags);
      printScaffoldResult(result.files, result.dryRun);
      return;
    }

    if (command === "config") {
      await runConfigCommand(flags.positionals, flags);
      return;
    }

    throw new Error(`Unknown command "${command}".`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`discoflow: ${message}`);
    process.exitCode = 1;
  }
}

interface ParsedFlags {
  cwd?: string;
  dryRun?: boolean;
  force?: boolean;
  help?: boolean;
  envPath?: string;
  outFile?: string;
  positionals: string[];
}

function parseFlags(args: string[]): ParsedFlags {
  const flags: ParsedFlags = { positionals: [] };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--dry-run") {
      flags.dryRun = true;
    } else if (arg === "--force") {
      flags.force = true;
    } else if (arg === "--help" || arg === "-h") {
      flags.help = true;
    } else if (arg === "--cwd") {
      flags.cwd = args[++index];
    } else if (arg === "--env") {
      flags.envPath = args[++index];
    } else if (arg === "--out") {
      flags.outFile = args[++index];
    } else {
      flags.positionals.push(arg);
    }
  }

  return flags;
}

async function runConfigCommand(
  positionals: string[],
  flags: ParsedFlags
): Promise<void> {
  const subcommand = positionals[0];

  if (subcommand !== "build") {
    throw new Error('Expected "discoflow config build".');
  }

  const result = await buildConfig({
    cwd: flags.cwd,
    envPath: flags.envPath,
    outFile: flags.outFile,
    write: !flags.dryRun
  });

  if (flags.dryRun) {
    console.log(JSON.stringify(redactSecrets(result.config), null, 2));
    return;
  }

  console.log(`Built runtime configuration: ${result.outFile}`);
}

function requireArg(value: string | undefined, message: string): asserts value is string {
  if (!value) {
    throw new Error(message);
  }
}

function printScaffoldResult(files: string[], dryRun: boolean): void {
  console.log(dryRun ? "Planned files:" : "Created files:");

  for (const file of files) {
    console.log(`- ${file}`);
  }
}

function printHelp(): void {
  console.log(`discoflow

Usage:
  discoflow new <project-name> [--dry-run] [--force]
  discoflow generate page <name> [--dry-run] [--force]
  discoflow generate middleware <name> [--dry-run] [--force]
  discoflow generate sender <name> [--dry-run] [--force]
  discoflow generate api <name> [--dry-run] [--force]
  discoflow config build [--cwd <dir>] [--env <path>] [--out <path>] [--dry-run]
`);
}

await main(process.argv.slice(2));
