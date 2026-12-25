import * as p from "@clack/prompts";
import pc from "picocolors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { versions } from "./versions";

const TEMPLATES = [
  { id: "react-web", label: "React (web)", hint: "Vite + React + TypeScript with @kuntiwar/lane-react" },
  { id: "react-native", label: "React Native", hint: "Expo + TypeScript, tokens only for now (components coming)" },
] as const;
type TemplateId = (typeof TEMPLATES)[number]["id"];

const THEMES = [
  { id: "cobalt", label: "Cobalt", hint: "default: cool slate, cobalt buttons" },
  { id: "ink", label: "Ink", hint: "near-black buttons, cobalt links" },
  { id: "sand", label: "Sand", hint: "warm sand neutrals, cobalt buttons" },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

const TEMPLATE_ALIASES: Record<string, TemplateId> = {
  "react-web": "react-web",
  react: "react-web",
  web: "react-web",
  "react-native": "react-native",
  native: "react-native",
  rn: "react-native",
  expo: "react-native",
};

const HELP = `
${pc.bold("create-lane")} — scaffold a project with Lane, the Growlane design system

${pc.bold("Usage")}
  npm create @kuntiwar/lane@latest ${pc.dim("[project-name] [options]")}
  npx @kuntiwar/create-lane ${pc.dim("[project-name] [options]")}

${pc.bold("Options")}
  -t, --template <name>   react-web | react-native
      --theme <name>      cobalt | ink | sand        ${pc.dim("(default theme of the new project)")}
      --overwrite         empty the target directory if it is not empty
  -y, --yes               skip prompts and use defaults
  -v, --version           print the version
  -h, --help              show this help

${pc.bold("Examples")}
  npm create @kuntiwar/lane@latest my-app -- --template react-web --theme ink
  npm create @kuntiwar/lane@latest ${pc.dim("   # interactive")}

Angular support is planned.
`;

function cancelled(): never {
  p.cancel("Cancelled.");
  process.exit(0);
}

function fail(message: string): never {
  p.log.error(message);
  process.exit(1);
}

function isValidPackageName(name: string): boolean {
  return /^(?:@[a-z\d\-*~][a-z\d\-*._~]*\/)?[a-z\d\-~][a-z\d\-._~]*$/.test(name);
}

function toValidPackageName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/^[._]/, "")
    .replace(/[^a-z\d\-~]+/g, "-")
    .replace(/^-+|-+$/g, "") || "lane-app";
}

function isEmptyDir(dir: string): boolean {
  const files = fs.readdirSync(dir);
  return files.length === 0 || (files.length === 1 && files[0] === ".git");
}

function emptyDir(dir: string): void {
  for (const file of fs.readdirSync(dir)) {
    if (file === ".git") continue;
    fs.rmSync(path.join(dir, file), { recursive: true, force: true });
  }
}

const TEXT_EXT = new Set([".json", ".ts", ".tsx", ".js", ".mjs", ".cjs", ".html", ".md", ".css", ".yml", ".yaml", ".txt"]);

function copyTemplate(from: string, to: string, replacements: Record<string, string>): void {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    // npm strips ".gitignore" from published packages, so templates ship it as "_gitignore".
    const targetName = entry.name === "_gitignore" ? ".gitignore" : entry.name;
    const target = path.join(to, targetName);
    if (entry.isDirectory()) {
      copyTemplate(source, target, replacements);
    } else if (TEXT_EXT.has(path.extname(entry.name)) || entry.name === "_gitignore") {
      let text = fs.readFileSync(source, "utf8");
      for (const [key, value] of Object.entries(replacements)) text = text.split(key).join(value);
      fs.writeFileSync(target, text);
    } else {
      fs.copyFileSync(source, target);
    }
  }
}

function detectPackageManager(): "npm" | "pnpm" | "yarn" | "bun" {
  const agent = process.env.npm_config_user_agent ?? "";
  if (agent.startsWith("pnpm")) return "pnpm";
  if (agent.startsWith("yarn")) return "yarn";
  if (agent.startsWith("bun")) return "bun";
  return "npm";
}

async function main(): Promise<void> {
  let parsed;
  try {
    parsed = parseArgs({
      args: process.argv.slice(2),
      allowPositionals: true,
      options: {
        template: { type: "string", short: "t" },
        theme: { type: "string" },
        overwrite: { type: "boolean" },
        yes: { type: "boolean", short: "y" },
        help: { type: "boolean", short: "h" },
        version: { type: "boolean", short: "v" },
      },
    });
  } catch (error) {
    console.log(HELP);
    fail((error as Error).message);
  }
  const { values, positionals } = parsed;

  if (values.help) return void console.log(HELP);
  if (values.version) return void console.log(versions.react.replace("^", ""));

  const useDefaults = Boolean(values.yes);
  p.intro(pc.bold("Lane") + pc.dim("  ·  the Growlane design system"));

  // 1. Project name
  let projectArg = positionals[0];
  if (!projectArg) {
    if (useDefaults) {
      projectArg = "lane-app";
    } else {
      const answer = await p.text({
        message: "Project name",
        placeholder: "lane-app",
        defaultValue: "lane-app",
        validate: (v) => (v && /[<>:"|?*]/.test(v) ? "Contains characters that are not allowed in folder names." : undefined),
      });
      if (p.isCancel(answer)) cancelled();
      projectArg = answer;
    }
  }
  const targetDir = path.resolve(process.cwd(), projectArg);
  const baseName = path.basename(targetDir);
  const packageName = isValidPackageName(baseName) ? baseName : toValidPackageName(baseName);

  // 2. Template
  let template: TemplateId | undefined;
  if (values.template) {
    template = TEMPLATE_ALIASES[values.template.toLowerCase()];
    if (!template) fail(`Unknown template "${values.template}". Use one of: ${TEMPLATES.map((t) => t.id).join(", ")}.`);
  } else if (useDefaults) {
    template = "react-web";
  } else {
    const answer = await p.select({
      message: "Which package do you want?",
      options: TEMPLATES.map((t) => ({ value: t.id, label: t.label, hint: t.hint })),
      initialValue: "react-web" as TemplateId,
    });
    if (p.isCancel(answer)) cancelled();
    template = answer;
  }

  // 3. Theme
  let theme: ThemeId | undefined;
  if (values.theme) {
    const found = THEMES.find((t) => t.id === values.theme!.toLowerCase());
    if (!found) fail(`Unknown theme "${values.theme}". Use one of: ${THEMES.map((t) => t.id).join(", ")}.`);
    theme = found.id;
  } else if (useDefaults) {
    theme = "cobalt";
  } else {
    const answer = await p.select({
      message: "Default theme?",
      options: THEMES.map((t) => ({ value: t.id, label: t.label, hint: t.hint })),
      initialValue: "cobalt" as ThemeId,
    });
    if (p.isCancel(answer)) cancelled();
    theme = answer;
  }

  // 4. Target directory
  if (fs.existsSync(targetDir) && !isEmptyDir(targetDir)) {
    if (values.overwrite) {
      emptyDir(targetDir);
    } else if (useDefaults) {
      fail(`Directory "${projectArg}" is not empty. Re-run with --overwrite or pick another name.`);
    } else {
      const action = await p.select({
        message: `"${projectArg}" is not empty. What now?`,
        options: [
          { value: "cancel", label: "Cancel" },
          { value: "overwrite", label: "Remove existing files and continue" },
          { value: "ignore", label: "Keep existing files and continue" },
        ],
      });
      if (p.isCancel(action) || action === "cancel") cancelled();
      if (action === "overwrite") emptyDir(targetDir);
    }
  }

  // 5. Scaffold
  const here = path.dirname(fileURLToPath(import.meta.url));
  const templateDir = path.resolve(here, "..", "templates", template);
  if (!fs.existsSync(templateDir)) fail(`Template "${template}" was not found in this package.`);

  const spinner = p.spinner();
  spinner.start("Creating your project");
  copyTemplate(templateDir, targetDir, {
    __APP_NAME__: packageName,
    __THEME__: theme,
    __LANE_REACT_VERSION__: versions.react,
    __LANE_NATIVE_VERSION__: versions.native,
  });
  spinner.stop(`Created ${pc.cyan(path.relative(process.cwd(), targetDir) || ".")}`);

  // 6. Next steps
  const pm = detectPackageManager();
  const install = pm === "yarn" ? "yarn" : `${pm} install`;
  const run = (script: string) => (pm === "npm" ? `npm run ${script}` : pm === "yarn" ? `yarn ${script}` : `${pm} run ${script}`);
  const cd = path.relative(process.cwd(), targetDir);
  const steps = [
    cd && cd !== "." ? `cd ${cd.includes(" ") ? `"${cd}"` : cd}` : null,
    install,
    template === "react-native" ? run("start") : run("dev"),
  ].filter(Boolean);

  p.note(steps.join("\n"), "Next steps");
  if (template === "react-native") {
    p.log.info("React Native components are coming. This template ships the tokens and themes for now.");
  }
  p.outro(`Theme: ${pc.bold(theme)} — change it any time in ${template === "react-web" ? "src/App.tsx" : "App.tsx"}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
