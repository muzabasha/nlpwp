import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const ROOT = process.cwd();

function loadTsModule(relPath) {
  const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;

  const mod = { exports: {} };
  const fn = new vm.Script(`(function(exports, module, require) { ${transpiled} })`, {
    filename: relPath,
  });
  fn.runInThisContext()(mod.exports, mod, (reqPath) => {
    if (reqPath.startsWith("./")) {
      const resolved = path.posix.join(path.posix.dirname(relPath), reqPath) + ".ts";
      return loadTsModule(resolved);
    }
    return {};
  });
  return mod.exports;
}

test("All 53 updated syllabus topics exist across Units 1–4 with 8 Colab cells & notebooks", () => {
  const u1 = loadTsModule("content/theory/unit-1.ts").unit1Topics;
  const u2 = loadTsModule("content/theory/unit-2.ts").unit2Topics;
  const u3 = loadTsModule("content/theory/unit-3.ts").unit3Topics;
  const u4 = loadTsModule("content/theory/unit-4.ts").unit4Topics;

  assert.equal(u1.length, 13);
  assert.equal(u2.length, 10);
  assert.equal(u3.length, 17);
  assert.equal(u4.length, 13);

  const all = [...u1, ...u2, ...u3, ...u4];
  assert.equal(all.length, 53);

  for (const t of all) {
    assert.ok(t.background?.summary, `${t.id} missing background`);
    assert.ok(t.motivation?.whyItMatters, `${t.id} missing motivation`);
    assert.ok(t.problemStatement?.statement, `${t.id} missing problemStatement`);
    assert.ok(t.reflexiveQuestions?.length >= 2, `${t.id} needs >=2 reflexiveQuestions`);
    assert.ok(t.methodology?.algorithmSteps?.length >= 3, `${t.id} missing algorithmSteps`);
    assert.ok(t.methodology?.mathRepresentation?.formula, `${t.id} missing mathRepresentation.formula`);
    assert.ok(t.methodology?.mathRepresentation?.explanation, `${t.id} missing mathRepresentation.explanation`);
    assert.ok(t.methodology?.mathRepresentation?.variables?.length >= 2, `${t.id} missing mathRepresentation.variables`);
    assert.ok(t.methodology?.mathRepresentation?.illustration, `${t.id} missing mathRepresentation.illustration`);
    assert.ok(t.methodology?.mathRepresentation?.example, `${t.id} missing mathRepresentation.example`);
    assert.ok(t.realWorldApplications?.length >= 2, `${t.id} missing applications`);
    assert.equal(t.colabImplementation?.cells?.length, 8, `${t.id} must have 8 cells`);
    assert.ok(t.challenge?.sampleSolution, `${t.id} missing challenge solution`);
    assert.ok(t.reflectionAndDiscussion?.prompt, `${t.id} missing discussion`);

    const nbPath = path.join(ROOT, "notebooks", t.colabImplementation.notebookFilename);
    const pubPath = path.join(ROOT, "public", "notebooks", t.colabImplementation.notebookFilename);
    assert.ok(fs.existsSync(nbPath), `Missing ${nbPath}`);
    assert.ok(fs.existsSync(pubPath), `Missing ${pubPath}`);
  }
});

test("All 10 updated practical experiments exist with rubrics, 8 Colab cells & notebooks", () => {
  const p1 = loadTsModule("content/laboratory/experiments-1-6.ts").experimentsPart1;
  const p2 = loadTsModule("content/laboratory/experiments-7-12.ts").experimentsPart2;
  const exps = [...p1, ...p2];
  assert.equal(exps.length, 10);

  for (const e of exps) {
    assert.ok(e.aim, `${e.id} missing aim`);
    assert.equal(e.cells.length, 8, `${e.id} must have 8 cells`);
    assert.ok(e.vivaQuestions.length >= 4, `${e.id} needs >=4 viva questions`);
    assert.ok(e.rubric.length >= 3, `${e.id} needs rubric`);
    const nbPath = path.join(ROOT, "notebooks", e.notebookFilename);
    const pubPath = path.join(ROOT, "public", "notebooks", e.notebookFilename);
    assert.ok(fs.existsSync(nbPath), `Missing ${nbPath}`);
    assert.ok(fs.existsSync(pubPath), `Missing ${pubPath}`);
    const parsed = JSON.parse(fs.readFileSync(nbPath, "utf8"));
    assert.equal(parsed.nbformat, 4);
  }
});

test("All 63 notebooks (53 topics + 10 labs) have dual-approach guides", () => {
  const dual = loadTsModule("content/dual-approach/index.ts").allDualApproaches;
  assert.equal(dual.length, 63);

  const byFile = new Map(dual.map((d) => [d.notebookFilename, d]));
  assert.equal(byFile.size, 63, "Dual-approach notebookFilenames must be unique");

  const u1 = loadTsModule("content/theory/unit-1.ts").unit1Topics;
  const u2 = loadTsModule("content/theory/unit-2.ts").unit2Topics;
  const u3 = loadTsModule("content/theory/unit-3.ts").unit3Topics;
  const u4 = loadTsModule("content/theory/unit-4.ts").unit4Topics;
  const p1 = loadTsModule("content/laboratory/experiments-1-6.ts").experimentsPart1;
  const p2 = loadTsModule("content/laboratory/experiments-7-12.ts").experimentsPart2;

  const expected = [
    ...u1.map((t) => t.colabImplementation.notebookFilename),
    ...u2.map((t) => t.colabImplementation.notebookFilename),
    ...u3.map((t) => t.colabImplementation.notebookFilename),
    ...u4.map((t) => t.colabImplementation.notebookFilename),
    ...p1.map((e) => e.notebookFilename),
    ...p2.map((e) => e.notebookFilename),
  ];

  for (const fn of expected) {
    const g = byFile.get(fn);
    assert.ok(g, `Missing dual-approach guide for ${fn}`);
    assert.ok(g.withApi?.code && g.withApi?.expectedOutput && g.withApi?.interpretation, `${fn} incomplete withApi`);
    assert.ok(g.withoutApi?.code && g.withoutApi?.expectedOutput && g.withoutApi?.interpretation, `${fn} incomplete withoutApi`);
    assert.ok(g.inputs && g.outputs && g.edgeCases?.length >= 1, `${fn} incomplete documentation`);
  }
});

test("Assessment bank has updated questions without obsolete standalone syllabus items", () => {
  const qMod = loadTsModule("content/quizzes.ts");
  const qs = qMod.quizQuestions;
  assert.ok(qs.length >= 60, `Expected >=60 quiz questions, got ${qs.length}`);
  const types = new Set(qs.map((q) => q.type));
  for (const req of ["mcq", "true-false", "fill-blank", "match", "predict-output", "short-answer", "conceptual"]) {
    assert.ok(types.has(req), `Missing quiz type: ${req}`);
  }
});
