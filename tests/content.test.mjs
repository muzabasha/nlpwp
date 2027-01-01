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

test("All 52 syllabus topics exist across Units 1–4 with 9 sections & 8 Colab cells", () => {
  const u1 = loadTsModule("content/theory/unit-1.ts").unit1Topics;
  const u2 = loadTsModule("content/theory/unit-2.ts").unit2Topics;
  const u3 = loadTsModule("content/theory/unit-3.ts").unit3Topics;
  const u4 = loadTsModule("content/theory/unit-4.ts").unit4Topics;

  assert.equal(u1.length, 20);
  assert.equal(u2.length, 13);
  assert.equal(u3.length, 13);
  assert.equal(u4.length, 6);

  const all = [...u1, ...u2, ...u3, ...u4];
  assert.equal(all.length, 52);

  for (const t of all) {
    assert.ok(t.background?.summary, `${t.id} missing background`);
    assert.ok(t.motivation?.whyItMatters, `${t.id} missing motivation`);
    assert.ok(t.problemStatement?.statement, `${t.id} missing problemStatement`);
    assert.ok(t.reflexiveQuestions?.length >= 2, `${t.id} needs >=2 reflexiveQuestions`);
    assert.ok(t.methodology?.algorithmSteps?.length >= 3, `${t.id} missing algorithmSteps`);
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

test("All 12 practical experiments exist with required rubrics and 8 Colab cells", () => {
  const p1 = loadTsModule("content/laboratory/experiments-1-6.ts").experimentsPart1;
  const p2 = loadTsModule("content/laboratory/experiments-7-12.ts").experimentsPart2;
  const exps = [...p1, ...p2];
  assert.equal(exps.length, 12);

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

test("Assessment bank includes 66 questions across all 7 question types", () => {
  const qMod = loadTsModule("content/quizzes.ts");
  const qs = qMod.quizQuestions;
  assert.equal(qs.length, 66);
  const types = new Set(qs.map((q) => q.type));
  for (const req of [
    "mcq",
    "true-false",
    "fill-blank",
    "match",
    "predict-output",
    "short-answer",
    "conceptual",
  ]) {
    assert.ok(types.has(req), `Missing quiz type: ${req}`);
  }
});

test("All 52 topics across Units 1–4 include 4-level Activity Tab with solutions", () => {
  const u1 = loadTsModule("content/theory/unit-1.ts").unit1Topics;
  const u2 = loadTsModule("content/theory/unit-2.ts").unit2Topics;
  const u3 = loadTsModule("content/theory/unit-3.ts").unit3Topics;
  const u4 = loadTsModule("content/theory/unit-4.ts").unit4Topics;
  const all = [...u1, ...u2, ...u3, ...u4];
  assert.equal(all.length, 52);

  for (const t of all) {
    assert.ok(Array.isArray(t.activities), `${t.id} missing activities`);
    assert.equal(t.activities.length, 4, `${t.id} must have 4 activity levels`);
    const levels = t.activities.map((a) => a.level).sort((a, b) => a - b);
    assert.deepEqual(levels, [1, 2, 3, 4], `${t.id} must have levels 1..4`);

    for (const act of t.activities) {
      assert.ok(act.title, `${t.id} L${act.level} missing title`);
      assert.ok(act.points?.length >= 3, `${t.id} L${act.level} needs >=3 points`);
      assert.ok(act.communicationPrompt, `${t.id} L${act.level} missing communicationPrompt`);
      assert.ok(act.solution?.summary, `${t.id} L${act.level} missing solution summary`);
      assert.ok(act.solution?.technicalSteps?.length >= 1, `${t.id} L${act.level} missing technicalSteps`);
      assert.ok(act.solution?.keyTakeaway, `${t.id} L${act.level} missing keyTakeaway`);
    }
  }
});

test("All 4 units have 10 HOTS scenario questions each with valid evaluation scheme & time plan", () => {
  const hots = loadTsModule("content/assessments/hots-questions.ts").hotsScenarioQuestions;
  assert.equal(hots.length, 40);

  for (const unitId of ["unit-1", "unit-2", "unit-3", "unit-4"]) {
    const unitHots = hots.filter((q) => q.unitId === unitId);
    assert.equal(unitHots.length, 10, `${unitId} must have 10 HOTS questions`);

    for (const q of unitHots) {
      assert.ok(["Analyze", "Evaluate", "Create"].includes(q.bloomLevel), `${q.id} must be HOTS Bloom level`);
      assert.ok(q.scenario && q.question, `${q.id} missing scenario/question`);
      assert.ok(q.timeManagementPlan, `${q.id} missing timeManagementPlan`);
      assert.ok(q.examinerPitfalls?.length >= 2, `${q.id} needs >=2 examinerPitfalls`);
      assert.ok(q.modelAnswerOutline?.length >= 2, `${q.id} needs >=2 modelAnswerOutline`);

      const marksSum = q.evaluationScheme.reduce((s, x) => s + x.marks, 0);
      const minsSum = q.evaluationScheme.reduce((s, x) => s + x.recommendedMinutes, 0);
      assert.equal(marksSum, q.totalMarks, `${q.id} scheme marks (${marksSum}) != totalMarks (${q.totalMarks})`);
      assert.equal(minsSum, q.recommendedMinutes, `${q.id} scheme mins (${minsSum}) != recommendedMinutes (${q.recommendedMinutes})`);
    }
  }
});

test("60 unique open-ended projects exist with objective, outcomes, guidelines, and deliverables", () => {
  const projs = loadTsModule("content/projects/all-projects.ts").openEndedProjects;
  assert.equal(projs.length, 60);

  const ids = new Set(projs.map((p) => p.id));
  const titles = new Set(projs.map((p) => p.title));
  assert.equal(ids.size, 60, "Project IDs must be unique");
  assert.equal(titles.size, 60, "Project titles must be unique");

  for (const p of projs) {
    assert.ok(p.objective, `${p.id} missing objective`);
    assert.ok(p.outcomes?.length >= 2, `${p.id} needs >=2 outcomes`);
    assert.ok(p.guidelines?.length >= 3, `${p.id} needs >=3 guidelines`);
    assert.ok(p.deliverables?.length >= 2, `${p.id} needs >=2 deliverables`);
  }
});

test("All 64 notebooks (52 topics + 12 labs) have complete dual-approach guides", () => {
  const dual = loadTsModule("content/dual-approach/index.ts").allDualApproaches;
  assert.equal(dual.length, 64);

  const byFile = new Map(dual.map((d) => [d.notebookFilename, d]));
  assert.equal(byFile.size, 64, "Dual-approach notebookFilenames must be unique");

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
