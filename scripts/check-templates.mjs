// Executes every query block of the system-analysis templates against a running OML server.
// Usage: node scripts/check-templates.mjs http://127.0.0.1:PORT
// Template parameters are bound to sample IRIs so call and navigation templates can be
// exercised without the editor UI. Exits non-zero if any block fails or a probe disagrees.
import fs from 'node:fs';

const url = process.argv[2];
if (!url) throw new Error('Pass the running OML URL');
const model = encodeURIComponent('cdf.example/mission-analysis/bundle');
const C = 'https://cdf.example/system-analysis/components#';
const X = 'https://cdf.example/mission-analysis/context#';
const dir = 'src/method/md/cdf/system-analysis/';

async function sparql(q, graph) {
  const r = await fetch(`${url}/v0/sparql/${model}?query=${encodeURIComponent(q)}`,
    { headers: { Accept: graph ? 'text/turtle' : 'application/sparql-results+json' } });
  const text = await r.text();
  if (!r.ok) throw new Error(`${r.status} ${text.slice(0, 300)}`);
  return graph ? text : JSON.parse(text);
}
const rowsOf = j => (j.results?.bindings || []).map(b => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v.value])));
const bind = (text, params) => text.replace(/\$\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));

function blocks(md) {
  const body = md.replace(/^---[\s\S]*?\n---\n/, '');
  const out = []; const re = /```(\w[\w-]*)\n([\s\S]*?)```/g; let m;
  while ((m = re.exec(body))) {
    let code = m[2];
    if (m[1] !== 'javascript') code = code.replace(/^---\n[\s\S]*?\n---\n/, '');
    out.push({ kind: m[1], code });
  }
  return out;
}

async function run(file, params, label) {
  const md = fs.readFileSync(dir + file, 'utf8');
  const results = [];
  for (const b of blocks(md)) {
    const code = bind(b.code, params);
    if (['compose', 'tree-editor', 'table-editor'].includes(b.kind)) continue;
    if (b.kind === 'javascript') {
      let html = '';
      const query = async q => ({ rows: rowsOf(await sparql(q, false)) });
      const document = { write: s => { html += s; } };
      await new Function('query', 'document', `return (async () => {${code}\n})();`)(query, document);
      results.push({ kind: b.kind, output: html.replace(/<[^>]+>/g, '') });
    } else {
      const graph = /\bCONSTRUCT\b/i.test(code);
      const res = await sparql(code, graph);
      results.push(graph
        ? { kind: b.kind, triples: res.split('\n').filter(l => /\.\s*$/.test(l) && !l.startsWith('@prefix')).length }
        : { kind: b.kind, rows: rowsOf(res) });
    }
  }
  console.log(`\n## ${file} [${label}]`);
  for (const r of results) console.log(r.kind, r.rows ? `${r.rows.length} rows` : r.triples !== undefined ? `${r.triples} triples` : r.output);
  return results;
}

let failures = 0;
const expect = (cond, msg) => { console.log((cond ? 'PASS ' : 'FAIL ') + msg); if (!cond) failures++; };
const short = v => String(v).replace(/^.*[#/]/, '');

// Call template: part vs part in different subsystems with a direct interface.
const a = await run('component-pair.md', { source: C + 'PayloadDataProcessor', target: C + 'OnBoardComputer' }, 'Processor vs OBC');
expect(a[0].rows.length === 0, 'Processor and OBC have no structural relation');
expect(a[1].rows.length === 1 && short(a[1].rows[0].Connection) === 'OBC_to_Payload' && a[1].rows[0].Direction === 'Second to first', 'one RS422 interface OBC_to_Payload (second to first)');
expect(/Payload and DataHandling/.test(a[5].output) && /no data exchange/.test(a[5].output), 'verdict names both disciplines and the missing exchange: ' + a[5].output);

// Call template: subsystem vs its own part.
const b = await run('component-pair.md', { source: C + 'PayloadSubsystem', target: C + 'MultispectralCamera' }, 'Payload subsystem vs camera');
expect(b[0].rows.some(r => r.Relationship === 'First directly contains second'), 'subsystem directly contains camera');
expect(b[0].rows.some(r => r.Relationship === 'Same responsible discipline'), 'same responsible discipline (Payload)');
expect(b[1].rows.length === 0, 'no crossing interface between a subsystem and its own part');

// Call template: subsystem vs subsystem, reversed order.
const c = await run('component-pair.md', { source: C + 'CommunicationSubsystem', target: C + 'OBDHSubsystem' }, 'Comms vs OBDH');
expect(c[1].rows.length === 1 && c[1].rows[0].Direction === 'Second to first', 'OBC_to_TTC (CAN) reported second to first');

// Call template: parts the requirements do not connect (no ADCS data interface, RID-13).
const d = await run('component-pair.md', { source: C + 'StarTracker', target: C + 'OnBoardComputer' }, 'StarTracker vs OBC');
expect(d[1].rows.length === 0 && /not wired/.test(d[5].output) && /AttitudeControl/.test(d[5].output), 'star tracker and OBC not wired; ADCS now has an owner');

// System vs part: indirect containment.
const e = await run('component-pair.md', { source: C + 'AgriculturalSatellite', target: C + 'ReactionWheel' }, 'Satellite vs wheel');
expect(e[0].rows.some(r => r.Relationship === 'First indirectly contains second' && short(r.Via) === 'AOCSSubsystem'), 'satellite indirectly contains wheel via AOCS');

// Navigation templates.
const n1 = await run('component.md', { member: C + 'PayloadSubsystem' }, 'navigate PayloadSubsystem');
expect(n1[0].rows.length === 1 && n1[0].rows[0].Kind === 'Subsystem', 'component overview identifies a subsystem');
expect(n1[2].rows.length === 5, 'payload subsystem shows 5 ports of its parts');
const n2 = await run('discipline.md', { member: X + 'Payload' }, 'navigate Payload discipline');
expect(n2[0].rows.length === 3, 'Payload discipline designs 3 components');
expect(n2[2].rows.length >= 2, 'Payload interfaces leave to other disciplines');

// Dashboard (compose).
const s = await run('dashboard.md', {}, 'system dashboard');
expect(s[1].rows.length === 36, 'component table lists 36 components (2 systems, 13 subsystems, 21 parts)');
expect(s[3].rows.length === 169, 'matrix has 13 subsystems x 13 disciplines');
const sat = s[4].rows.find(r => short(r.Element) === 'AgriculturalSatellite');
expect(sat && sat.Parts === '19', 'mass budget counts 19 parts under the satellite');
const weighed = s[5].rows.reduce((t, r) => t + Number(r.Parts), 0);
expect(weighed === 21, 'mass chart covers all 21 parts');
const massRows = s[4].rows.map(r => short(r.Element) + '=' + r.TotalMass + ' (' + r.Completeness + ')').join('; ');
console.log('Mass budget:', massRows);
expect(!s[6].rows.some(r => r.Gap === 'No responsible discipline'), 'every component has a responsible discipline (ADCS gap closed)');
expect(s[6].rows.some(r => r.Gap === 'Port not connected' && short(r.Element) === 'StarTracker.Attitude_Out'), 'unconnected star tracker port reported');
console.log('\nSystem gaps:', s[6].rows.map(r => `${short(r.Element)}: ${r.Gap}`).join('; '));
console.log('Cross-discipline interfaces:', s[7].rows.map(r => `${short(r.Connection)} ${short(r.FromDiscipline)}->${short(r.ToDiscipline)} ${r.Status}`).join('; '));

// Budgets (compose).
const g = await run('budgets.md', {}, 'budgets');
const massTotal = g[0].rows.find(r => r.Budget === 'Mass');
expect(massTotal && massTotal.Allocated === '343 kg' && massTotal.Status === 'Margin not kept', 'mass: 343 of 350 kg allocated, 5% margin not kept');
const powerTotal = g[0].rows.find(r => r.Budget === 'Power');
expect(powerTotal && powerTotal.Allocated === '336 W' && powerTotal.Status === 'Margin not kept', 'power: 336 of 350 W allocated, 5% margin not kept');
expect(/0\.950000/.test(g[1].output) && /Target met/.test(g[1].output), 'reliability: product of 11 allocations meets 0.95');
expect(g[2].rows.length === 12, 'allocation table covers the 12 satellite subsystems');
expect(g[4].rows.some(r => r.Requirement === 'PILOT1-OBCREQ-01' && r.Verdict === 'Looser than the allocation'), 'OBC reliability 0.98 flagged as looser than 0.99795');
expect(g[5].rows.length === 1 && g[5].rows[0].Requirement === 'PILOT1-SYSREQ-18', 'SYSREQ-18 statement (10 kg) disagrees with its value (14 kg)');

// Traceability (compose).
const t = await run('traceability.md', {}, 'traceability');
const sub = t[0].rows.find(r => r.Level === '3. Subsystem');
expect(t[0].rows.length === 3 && sub && sub.Requirements === '166', '13 mission, 70 system, 166 subsystem requirements');
expect(t[3].rows.filter(r => r.Problem === 'Identifier used more than once').length === 6, 'three reused identifiers (six rows)');
expect(t[3].rows.some(r => short(r.Requirement) === 'PAYREQ_6' && r.Detail === 'PILOT1-RELREQ-44'), 'PAYREQ-6 parent RELREQ-44 does not exist');
expect(t[4].rows.length === 13, '13 review findings listed');

console.log(failures ? `\n${failures} check(s) failed` : '\nAll template checks passed');
process.exit(failures ? 1 : 0);
