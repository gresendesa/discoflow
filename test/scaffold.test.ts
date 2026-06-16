import { mkdtemp, readFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";
import { scaffoldComponent, scaffoldProject } from "../src/cli/scaffold.js";
import { createTemplateRenderer } from "../src/index.js";

describe("scaffolding", () => {
  it("renders project files with Nunjucks templates", async () => {
    const cwd = await mkdtemp(join(tmpdir(), "discoflow-project-"));

    const result = await scaffoldProject("My Bot", { cwd });
    const packageJson = await readFile(join(cwd, "my-bot", "package.json"), "utf8");
    const config = await readFile(join(cwd, "my-bot", "discoflow.yaml"), "utf8");

    expect(result.files.length).toBeGreaterThan(5);
    expect(packageJson).toContain('"name": "my-bot"');
    expect(config).toContain("${DISCORD_TOKEN}");
  });

  it("renders component files with stable names", async () => {
    const cwd = await mkdtemp(join(tmpdir(), "discoflow-component-"));

    await scaffoldComponent("page", "Support Desk", { cwd });
    const page = await readFile(join(cwd, "src/pages/support-desk.ts"), "utf8");

    expect(page).toContain("supportDeskPage");
    expect(page).toContain('name: "support-desk"');
  });

  it("supports direct template rendering", () => {
    const renderer = createTemplateRenderer();

    expect(
      renderer.render({
        template: "component/middleware.ts.njk",
        data: {
          component: {
            camel: "audit",
            kebab: "audit"
          }
        }
      })
    ).toContain("auditMiddleware");
  });
});
