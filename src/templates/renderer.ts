import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import nunjucks from "nunjucks";

export interface TemplateRendererOptions {
  templatesRoot?: string;
}

export interface RenderTemplateOptions {
  template: string;
  data: Record<string, unknown>;
}

export class TemplateRenderer {
  private readonly env: nunjucks.Environment;

  constructor(options: TemplateRendererOptions = {}) {
    const root = options.templatesRoot ?? defaultTemplatesRoot();
    this.env = new nunjucks.Environment(new nunjucks.FileSystemLoader(root), {
      autoescape: false,
      trimBlocks: true,
      lstripBlocks: true
    });
  }

  render(options: RenderTemplateOptions): string {
    return this.env.render(options.template, options.data);
  }

  async renderStringFile(
    templatePath: string,
    data: Record<string, unknown>
  ): Promise<string> {
    const content = await readFile(templatePath, "utf8");
    return nunjucks.renderString(content, data);
  }
}

export function createTemplateRenderer(
  options: TemplateRendererOptions = {}
): TemplateRenderer {
  return new TemplateRenderer(options);
}

export function defaultTemplatesRoot(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return resolve(here, "../../templates");
}
