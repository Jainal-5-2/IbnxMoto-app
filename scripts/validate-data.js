// Run: node scripts/validate-data.js
// Checks every ID reference in src/data/*.json. Exit code 1 if any problem is found.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'src', 'data');
const load = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));

const brands = load('brands.json');
const sources = load('sources.json');
const cats = load('problem-categories.json');
const bikes = load('motorcycles.json');
const problems = load('problems.json');
const flows = load('diagnosis-flows.json');
const maint = load('maintenance.json');
const mech = load('mechanics.json');

const issues = [];
const STATUSES = ['draft', 'reviewed', 'published'];
const DIFFS = ['beginner', 'intermediate', 'advanced'];
const ids = (arr) => new Set(arr.map((x) => x.id));
const dupes = (name, arr) => {
  const seen = new Set();
  arr.forEach((x) => { if (seen.has(x.id)) issues.push(`${name}: duplicate id "${x.id}"`); seen.add(x.id); });
};
[['brands', brands], ['sources', sources], ['categories', cats], ['motorcycles', bikes], ['problems', problems], ['flows', flows], ['maintenance', maint], ['mechanics', mech.listings]].forEach(([n, a]) => dupes(n, a));

const brandIds = ids(brands), srcIds = ids(sources), catIds = ids(cats), bikeIds = ids(bikes), probIds = ids(problems);

const checkCommon = (name, rec) => {
  if (!STATUSES.includes(rec.reviewStatus)) issues.push(`${name} ${rec.id}: bad reviewStatus "${rec.reviewStatus}"`);
  (rec.sourceIds || []).forEach((s) => { if (!srcIds.has(s)) issues.push(`${name} ${rec.id}: unknown source "${s}"`); });
  if (rec.reviewStatus !== 'draft' && !(rec.sourceIds || []).length) issues.push(`${name} ${rec.id}: reviewed/published record has no sources`);
};

bikes.forEach((b) => {
  checkCommon('motorcycle', b);
  if (!brandIds.has(b.brandId)) issues.push(`motorcycle ${b.id}: unknown brand "${b.brandId}"`);
});
problems.forEach((p) => {
  checkCommon('problem', p);
  if (!catIds.has(p.categoryId)) issues.push(`problem ${p.id}: unknown category "${p.categoryId}"`);
  if (!DIFFS.includes(p.difficulty)) issues.push(`problem ${p.id}: bad difficulty "${p.difficulty}"`);
  if (!p.motorcycleIds.length) issues.push(`problem ${p.id}: no motorcycleIds`);
  p.motorcycleIds.forEach((m) => { if (!bikeIds.has(m)) issues.push(`problem ${p.id}: unknown motorcycle "${m}"`); });
  (p.relatedProblemIds || []).forEach((r) => { if (!probIds.has(r)) issues.push(`problem ${p.id}: unknown related problem "${r}"`); });
  ['symptoms', 'possibleCauses', 'diagnosticSteps', 'solutions'].forEach((k) => { if (!p[k] || !p[k].length) issues.push(`problem ${p.id}: empty ${k}`); });
  if (!Array.isArray(p.warnings)) issues.push(`problem ${p.id}: warnings must be an array`);
});
flows.forEach((f) => {
  checkCommon('flow', f);
  f.motorcycleIds.forEach((m) => { if (!bikeIds.has(m)) issues.push(`flow ${f.id}: unknown motorcycle "${m}"`); });
  const qIds = ids(f.questions), rIds = ids(f.results);
  dupes(`flow ${f.id} questions`, f.questions); dupes(`flow ${f.id} results`, f.results);
  if (!qIds.has(f.startQuestionId)) issues.push(`flow ${f.id}: unknown start question`);
  const reached = new Set();
  const walk = (qid, trail) => {
    if (trail.includes(qid)) { issues.push(`flow ${f.id}: loop at question "${qid}"`); return; }
    reached.add(qid);
    const q = f.questions.find((x) => x.id === qid);
    if (!q) return;
    if (q.options.length < 2 && f.questions.length > 1) issues.push(`flow ${f.id}: question "${qid}" has fewer than 2 options`);
    q.options.forEach((o) => {
      if (o.next.questionId) {
        if (!qIds.has(o.next.questionId)) issues.push(`flow ${f.id}: "${qid}" -> unknown question "${o.next.questionId}"`);
        else walk(o.next.questionId, [...trail, qid]);
      } else if (o.next.resultId) {
        if (!rIds.has(o.next.resultId)) issues.push(`flow ${f.id}: "${qid}" -> unknown result "${o.next.resultId}"`);
        reached.add('r:' + o.next.resultId);
      } else issues.push(`flow ${f.id}: option in "${qid}" has no next`);
    });
  };
  walk(f.startQuestionId, []);
  f.questions.forEach((q) => { if (!reached.has(q.id)) issues.push(`flow ${f.id}: question "${q.id}" is unreachable`); });
  f.results.forEach((r) => {
    if (!reached.has('r:' + r.id)) issues.push(`flow ${f.id}: result "${r.id}" is unreachable`);
    if (!['possibleCauses', 'stop'].includes(r.type)) issues.push(`flow ${f.id}: result "${r.id}" bad type`);
    (r.problemIds || []).forEach((p) => { if (!probIds.has(p)) issues.push(`flow ${f.id}: result "${r.id}" unknown problem "${p}"`); });
  });
});
maint.forEach((m) => {
  checkCommon('maintenance', m);
  m.motorcycleIds.forEach((b) => { if (!bikeIds.has(b)) issues.push(`maintenance ${m.id}: unknown motorcycle "${b}"`); });
});
mech.listings.forEach((m) => {
  if (!m.name) issues.push(`mechanic ${m.id}: missing name`);
  if (!m.phone && !m.address) issues.push(`mechanic ${m.id}: needs a phone or an address`);
});

if (issues.length) {
  console.error(`Data check found ${issues.length} problem(s):`);
  issues.forEach((i) => console.error(' - ' + i));
  process.exit(1);
}
console.log(`Data OK: ${brands.length} brands, ${bikes.length} motorcycles, ${problems.length} problems, ${flows.length} flows, ${maint.length} maintenance topics, ${mech.listings.length} mechanic listings.`);
