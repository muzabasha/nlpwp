import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const ROOT = process.cwd();
const OUT_GITHUB_NOTEBOOKS = path.join(ROOT, "notebooks");
const OUT_PUBLIC_NOTEBOOKS = path.join(ROOT, "public", "notebooks");

fs.mkdirSync(OUT_GITHUB_NOTEBOOKS, { recursive: true });
fs.mkdirSync(OUT_PUBLIC_NOTEBOOKS, { recursive: true });

function loadTsExport(relPath, exportName) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;

  const moduleObj = { exports: {} };
  const fn = new vm.Script(
    `(function(exports, module, require) { ${transpiled} })`,
    { filename: relPath }
  );
  const safeRequire = () =>
    new Proxy({}, { get: () => ({}) });
  fn.runInThisContext()(moduleObj.exports, moduleObj, safeRequire);
  return moduleObj.exports[exportName];
}

function toNotebookLines(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  return lines.map((line, i) => (i < lines.length - 1 ? `${line}\n` : line));
}

function formatCodeCellForColab(cell, primaryLanguage) {
  if (cell.language === "java" && primaryLanguage === "java") {
    const firstLineMatch = cell.code.match(/\/\/\s*File:\s*([A-Za-z0-9_]+\.java)/);
    const classMatch = cell.code.match(/public\s+(?:class|interface|enum|record)\s+([A-Za-z0-9_]+)/);
    const filename = firstLineMatch
      ? firstLineMatch[1]
      : classMatch
      ? `${classMatch[1]}.java`
      : `Main_${cell.cellNumber}.java`;
    const mainClass = classMatch ? classMatch[1] : filename.replace(/\.java$/, "");
    const hasMain = /public\s+static\s+void\s+main\s*\(/.test(cell.code);

    const wrapped = [
      `%%writefile ${filename}`,
      cell.code,
    ].join("\n");

    const cells = [
      {
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toNotebookLines(wrapped),
      },
    ];

    if (hasMain) {
      cells.push({
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toNotebookLines(`!javac ${filename} && java ${mainClass}`),
      });
    } else {
      cells.push({
        cell_type: "code",
        execution_count: null,
        metadata: {},
        outputs: [],
        source: toNotebookLines(`!javac ${filename}`),
      });
    }
    return cells;
  }

  return [
    {
      cell_type: "code",
      execution_count: null,
      metadata: {},
      outputs: [],
      source: toNotebookLines(cell.code),
    },
  ];
}

function buildDualApproachCells(guide) {
  if (!guide) return [];
  const cells = [
    {
      cell_type: "markdown",
      metadata: {},
      source: toNotebookLines(
        [
          `---`,
          `## Dual-Approach Implementation: With API vs. Without API (Pure Python)`,
          ``,
          `**Inputs:** ${guide.inputs}`,
          `**Outputs:** ${guide.outputs}`,
          `**Edge Cases:** ${guide.edgeCases.join(" | ")}`,
        ].join("\n")
      ),
    },
  ];

  for (const variant of [guide.withApi, guide.withoutApi]) {
    cells.push({
      cell_type: "markdown",
      metadata: {},
      source: toNotebookLines(
        [
          `### ${variant.label} — \`${variant.apiUsed}\``,
          ``,
          variant.description,
          ``,
          `- **Time / Space Complexity:** ${variant.complexity.time} • ${variant.complexity.space}`,
          `- **When to Use:** ${variant.whenToUse}`,
        ].join("\n")
      ),
    });
    cells.push({
      cell_type: "code",
      execution_count: null,
      metadata: {},
      outputs: [],
      source: toNotebookLines(variant.code),
    });
    cells.push({
      cell_type: "markdown",
      metadata: {},
      source: toNotebookLines(
        [
          `**Expected Verified Output:**`,
          "```text",
          variant.expectedOutput,
          "```",
          ``,
          `**Interpretation:** ${variant.interpretation}`,
        ].join("\n")
      ),
    });
  }

  cells.push({
    cell_type: "markdown",
    metadata: {},
    source: toNotebookLines(`> **Key Comparison Takeaway:** ${guide.comparisonSummary}`),
  });
  return cells;
}

function buildNotebook({ title, subtitle, metaLine, cells, primaryLanguage, dualApproach }) {
  const nbCells = [
    {
      cell_type: "markdown",
      metadata: {},
      source: toNotebookLines(
        `# ${title}\n\n${subtitle}\n\n**Course:** Natural Language Processing (B24EA0602 / B24EA0604) — B.Tech VI Semester\n\n${metaLine}\n\n> **Static Platform Note:** Run these cells sequentially in Google Colab or local Jupyter. All datasets are offline-safe synthetic or built-in corpus samples.`
      ),
    },
  ];

  for (const c of cells) {
    nbCells.push({
      cell_type: "markdown",
      metadata: {},
      source: toNotebookLines(
        `### Cell ${c.cellNumber}: ${c.title} (${c.language.toUpperCase()})\n\n${c.explanation}`
      ),
    });
    const codeCells = formatCodeCellForColab(c, primaryLanguage);
    nbCells.push(...codeCells);
    if (c.expectedOutput) {
      nbCells.push({
        cell_type: "markdown",
        metadata: {},
        source: toNotebookLines(
          `**Expected Sample Output:**\n\`\`\`text\n${c.expectedOutput}\n\`\`\``
        ),
      });
    }
  }

  if (dualApproach) {
    nbCells.push(...buildDualApproachCells(dualApproach));
  }

  return {
    nbformat: 4,
    nbformat_minor: 5,
    metadata: {
      colab: {
        name: title,
        provenance: [],
      },
      kernelspec: {
        display_name: "Python 3",
        name: "python3",
      },
      language_info: {
        name: "python",
        version: "3.10.0",
      },
    },
    cells: nbCells,
  };
}

function writeNotebook(filename, nb) {
  const json = JSON.stringify(nb, null, 2) + "\n";
  fs.writeFileSync(path.join(OUT_GITHUB_NOTEBOOKS, filename), json, "utf8");
  fs.writeFileSync(path.join(OUT_PUBLIC_NOTEBOOKS, filename), json, "utf8");
}

for (const dir of [OUT_GITHUB_NOTEBOOKS, OUT_PUBLIC_NOTEBOOKS]) {
  for (const file of fs.readdirSync(dir)) {
    if (file.endsWith(".ipynb")) {
      fs.unlinkSync(path.join(dir, file));
    }
  }
}

const dualSources = [
  ["content/dual-approach/unit-1.ts", "dualApproachUnit1"],
  ["content/dual-approach/unit-2.ts", "dualApproachUnit2"],
  ["content/dual-approach/unit-3.ts", "dualApproachUnit3"],
  ["content/dual-approach/unit-4.ts", "dualApproachUnit4"],
  ["content/dual-approach/labs.ts", "dualApproachLabs"],
];
const dualByFilename = new Map();
for (const [rel, expName] of dualSources) {
  const list = loadTsExport(rel, expName);
  for (const item of list) {
    dualByFilename.set(item.notebookFilename, item);
  }
}

const topicSources = [
  ["content/theory/unit-1.ts", "unit1Topics"],
  ["content/theory/unit-2.ts", "unit2Topics"],
  ["content/theory/unit-3-m1.ts", "unit3Module1Topics"],
  ["content/theory/unit-3-m2.ts", "unit3Module2Topics"],
  ["content/theory/unit-4.ts", "unit4Topics"],
];

let topicCount = 0;
for (const [rel, expName] of topicSources) {
  const topics = loadTsExport(rel, expName);
  for (const t of topics) {
    const nb = buildNotebook({
      title: `${t.unitId.toUpperCase()} — ${t.title}`,
      subtitle: t.subtitle,
      metaLine: `**CO Mapping:** ${t.coMapping.join(", ")} | **Bloom's Level:** ${t.bloomLevel}`,
      cells: t.colabImplementation.cells,
      primaryLanguage: t.colabImplementation.primaryLanguage,
      dualApproach: dualByFilename.get(t.colabImplementation.notebookFilename),
    });
    writeNotebook(t.colabImplementation.notebookFilename, nb);
    topicCount++;
  }
}

const expSources = [
  ["content/laboratory/experiments-1-6.ts", "experimentsPart1"],
  ["content/laboratory/experiments-7-12.ts", "experimentsPart2"],
];

let expCount = 0;
for (const [rel, expName] of expSources) {
  const exps = loadTsExport(rel, expName);
  for (const e of exps) {
    const nb = buildNotebook({
      title: `Experiment ${e.number}: ${e.title}`,
      subtitle: e.aim,
      metaLine: `**CO Mapping:** ${e.coMapping.join(", ")} | **Bloom's Level:** ${e.bloomLevel}\n\n**Offline Note:** ${e.offlineNote}`,
      cells: e.cells,
      primaryLanguage: "python",
      dualApproach: dualByFilename.get(e.notebookFilename),
    });
    writeNotebook(e.notebookFilename, nb);
    expCount++;
  }
}

console.log(`Generated ${topicCount} topic notebooks and ${expCount} experiment notebooks (${topicCount + expCount} total) in notebooks/ and public/notebooks/.`);
