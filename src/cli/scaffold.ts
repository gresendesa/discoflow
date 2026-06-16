import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { createTemplateRenderer } from "../templates/index.js";
import { createNameVariants, type NameVariants } from "./names.js";

export interface FilePlan {
  template: string;
  target: string;
}

export interface ScaffoldOptions {
  cwd?: string;
  dryRun?: boolean;
  force?: boolean;
}

export interface ScaffoldResult {
  files: string[];
  dryRun: boolean;
}

const PROJECT_FILES: FilePlan[] = [
  { template: "project/package.json.njk", target: "package.json" },
  { template: "project/tsconfig.json.njk", target: "tsconfig.json" },
  { template: "project/discoflow.yaml.njk", target: "discoflow.yaml" },
  { template: "project/apis.yaml.njk", target: "apis.yaml" },
  { template: "project/env.example.njk", target: ".env.example" },
  { template: "project/gitignore.njk", target: ".gitignore" },
  { template: "project/README.md.njk", target: "README.md" },
  { template: "project/src/index.ts.njk", target: "src/index.ts" },
  { template: "project/src/pages/home.ts.njk", target: "src/pages/home.ts" },
  {
    template: "project/src/middlewares/audit.ts.njk",
    target: "src/middlewares/audit.ts"
  },
  {
    template: "project/src/senders/console.ts.njk",
    target: "src/senders/console.ts"
  },
  { template: "project/src/apis/example.ts.njk", target: "src/apis/example.ts" },
  { template: "project/test/home.test.ts.njk", target: "test/home.test.ts" }
];

const COMPONENT_TEMPLATES = {
  page: {
    template: "component/page.ts.njk",
    target: (name: NameVariants) => join("src", "pages", `${name.kebab}.ts`)
  },
  middleware: {
    template: "component/middleware.ts.njk",
    target: (name: NameVariants) => join("src", "middlewares", `${name.kebab}.ts`)
  },
  sender: {
    template: "component/sender.ts.njk",
    target: (name: NameVariants) => join("src", "senders", `${name.kebab}.ts`)
  },
  api: {
    template: "component/api.ts.njk",
    target: (name: NameVariants) => join("src", "apis", `${name.kebab}.ts`)
  }
} as const;

export type ComponentKind = keyof typeof COMPONENT_TEMPLATES;

export async function scaffoldProject(
  projectName: string,
  options: ScaffoldOptions = {}
): Promise<ScaffoldResult> {
  const name = createNameVariants(projectName);
  const cwd = options.cwd ?? process.cwd();
  const projectRoot = resolve(cwd, name.kebab);
  const renderer = createTemplateRenderer();
  const files: string[] = [];

  for (const file of PROJECT_FILES) {
    const target = join(projectRoot, file.target);
    files.push(target);

    if (options.dryRun) {
      continue;
    }

    const content = renderer.render({
      template: file.template,
      data: { project: name }
    });

    await writeSafeFile(target, content, options.force);
  }

  return { files, dryRun: Boolean(options.dryRun) };
}

export async function scaffoldComponent(
  kind: ComponentKind,
  componentName: string,
  options: ScaffoldOptions = {}
): Promise<ScaffoldResult> {
  const definition = COMPONENT_TEMPLATES[kind];
  const name = createNameVariants(componentName);
  const cwd = options.cwd ?? process.cwd();
  const target = resolve(cwd, definition.target(name));
  const renderer = createTemplateRenderer();

  if (!options.dryRun) {
    const content = renderer.render({
      template: definition.template,
      data: { component: name }
    });

    await writeSafeFile(target, content, options.force);
  }

  return { files: [target], dryRun: Boolean(options.dryRun) };
}

async function writeSafeFile(
  target: string,
  content: string,
  force = false
): Promise<void> {
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content, {
    encoding: "utf8",
    flag: force ? "w" : "wx"
  });
}
