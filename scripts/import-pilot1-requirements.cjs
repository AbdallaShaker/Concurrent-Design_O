// Imports the PILOT1 requirements workbook (Requirements_03_08_2026.xlsx) into OML descriptions.
// The workbook is not in this repository. Unzip it first (an .xlsx file is a zip archive), then run:
//   node scripts/import-pilot1-requirements.cjs <unzipped-xlsx-folder> <output-folder>
// It writes requirements.oml (mission level), system-requirements.oml and subsystem-requirements.oml.
// Copy the first to src/model/oml/cdf.example/mission-analysis and the other two to .../system-analysis.
// Review findings (review-findings.oml) are written by hand: they need engineering judgement.
const fs = require('fs'), path = require('path');
const [dir, out] = process.argv.slice(2);
const SOURCE = 'Requirements_03_08_2026.xlsx';

// ---------- xlsx reading ----------
const dec = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const ss = [...fs.readFileSync(path.join(dir, 'xl/sharedStrings.xml'), 'utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)]
  .map(m => dec([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map(x => x[1]).join('')));
const wb = fs.readFileSync(path.join(dir, 'xl/workbook.xml'), 'utf8');
const rels = fs.readFileSync(path.join(dir, 'xl/_rels/workbook.xml.rels'), 'utf8');
const sheets = {};
for (const m of wb.matchAll(/<sheet [^>]*name="([^"]*)"[^>]*r:id="([^"]*)"/g)) {
  const t = rels.match(new RegExp('Id="' + m[2] + '"[^>]*Target="([^"]*)"'));
  const x = fs.readFileSync(path.join(dir, 'xl', t[1]), 'utf8');
  const cells = {}; let maxRow = 0;
  for (const c of x.matchAll(/<c r="([A-Z]+)(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const v = (c[4] || '').match(/<v>([\s\S]*?)<\/v>/); const is = (c[4] || '').match(/<t[^>]*>([\s\S]*?)<\/t>/);
    let val = v ? v[1] : (is ? dec(is[1]) : '');
    if (/t="s"/.test(c[3]) && v) val = ss[+v[1]];
    val = String(val).replace(/\s+/g, ' ').trim();
    if (val !== '') { cells[c[1] + c[2]] = val; maxRow = Math.max(maxRow, +c[2]); }
  }
  // Merged cells: copy the top-left value down the range (same column only).
  for (const mc of x.matchAll(/<mergeCell ref="([A-Z]+)(\d+):([A-Z]+)(\d+)"/g)) {
    if (mc[1] !== mc[3]) continue;
    const top = cells[mc[1] + mc[2]];
    for (let r = +mc[2] + 1; r <= +mc[4]; r++) if (top && !cells[mc[1] + r]) cells[mc[1] + r] = top;
  }
  sheets[dec(m[1]).trim()] = { cells, maxRow, get: (col, r) => cells[col + r] || '' };
}

// ---------- reading the requirement rows ----------
const reqs = []; // { iri, id, level, text, parents (raw), sheet, row, discipline, constrains, justification }
const isId = s => /^PILOT1-[A-Za-z]+-\d+$/.test(s);
const iriOf = id => id.replace(/^PILOT1-/, '').replace(/-/g, '_');
const seen = new Map();
function add(r) {
  let iri = iriOf(r.id);
  if (seen.has(r.id)) iri += '_' + r.dupSuffix; // the source reuses an identifier
  seen.set(r.id, (seen.get(r.id) || 0) + 1);
  reqs.push({ ...r, iri });
}

// Mission and system requirements (column A is filled down: no merged cells in this sheet).
{
  const s = sheets['Mission Reqs and System Reqs']; let mreqIri = null, mreqCount = {};
  for (let r = 1; r <= s.maxRow; r++) {
    const a = s.get('A', r), c = s.get('C', r);
    if (isId(a)) {
      mreqCount[a] = (mreqCount[a] || 0) + 1;
      const dup = mreqCount[a] > 1;
      add({ id: a, level: 'M', text: s.get('B', r), sheet: 'Mission Reqs and System Reqs', row: r, dupSuffix: 'Comms' });
      mreqIri = reqs[reqs.length - 1].iri;
    }
    if (isId(c)) add({ id: c, level: 'S', text: s.get('D', r), parentIris: [mreqIri], rawTrace: reqs.find(q => q.iri === mreqIri).id, sheet: 'Mission Reqs and System Reqs', row: r, budgetCell: s.get('F', r) });
  }
}
function simpleSheet(name, cols, extra = () => ({})) {
  const s = sheets[name];
  for (let r = 1; r <= s.maxRow; r++) {
    const [pc, ic, tc, jc] = cols; const id = s.get(ic, r);
    if (!isId(id)) continue;
    add({ id, level: 'B', text: s.get(tc, r), rawTrace: s.get(pc, r), justification: jc ? s.get(jc, r) : '', sheet: name, row: r, ...extra(id, s, r) });
  }
}
simpleSheet('Reliability Reqs', ['A', 'B', 'C']);
simpleSheet('Payload', ['A', 'B', 'C']);
simpleSheet('MissionAnalysis', ['A', 'B', 'C']);
simpleSheet('OBC', ['A', 'B', 'C']);
simpleSheet('COM', ['A', 'B', 'C', 'D'], () => ({ dupSuffix: 'Polarization' }));
simpleSheet('ST&TH&Mech (2)', ['A', 'B', 'C']);
simpleSheet('ST&TH&Mech (2)', ['E', 'F', 'G']);
simpleSheet('ST&TH&Mech (2)', ['I', 'J', 'K'], () => ({ dupSuffix: 'Mass' }));
simpleSheet('Propulsion', ['A', 'B', 'C']);
simpleSheet('ADCS', ['A', 'B', 'C']);
simpleSheet('Power', ['A', 'B', 'D']);

// Resolve written parent identifiers to model elements (first use of an identifier wins).
const byId = new Map(); for (const q of reqs) if (!byId.has(q.id)) byId.set(q.id, q.iri);
for (const q of reqs) if (!q.parentIris) q.parentIris = ((q.rawTrace || "").match(/PILOT1-[A-Za-z]+-\d+/g) || []).map(p => byId.get(p)).filter(Boolean);

// ---------- allocation to disciplines and components ----------
const sheetDiscipline = { 'Reliability Reqs': 'Reliability', Payload: 'Payload', MissionAnalysis: 'Orbit', OBC: 'DataHandling', Propulsion: 'Propulsion', ADCS: 'AttitudeControl', Power: 'Power' };
const sheetComponent = { Payload: 'PayloadSubsystem', MissionAnalysis: 'AgriculturalSatellite', OBC: 'OBDHSubsystem', Propulsion: 'PropulsionSubsystem', ADCS: 'AOCSSubsystem', Power: 'PowerSubsystem' };
const prefixInfo = {
  TTCREQ: ['Communications', 'CommunicationSubsystem', 'CommunicationAntenna'],
  DTSREQ: ['Communications', 'DTSSubsystem', 'XBandAntenna'],
  GNSSREQ: ['Communications', 'GNSSSubsystem', 'GNSSAntenna'],
  STREQ: ['Structures', 'StructureSubsystem'], THEQ: ['Thermal', 'ThermalSubsystem'], MechEQ: ['Structures', 'MechanismsSubsystem'],
};
const sysAlloc = {
  1: ['Reliability', 'AgriculturalSatellite'], 2: ['Power', 'AgriculturalSatellite'], 3: ['Payload', 'PayloadSubsystem'], 4: ['AttitudeControl', 'AOCSSubsystem'],
  5: ['Power', 'PowerSubsystem'], 6: ['Communications', 'CommunicationSubsystem'], 7: ['Communications', 'DTSSubsystem'], 8: ['DataHandling', 'OBDHSubsystem'],
  9: ['Communications', 'GNSSSubsystem'], 10: ['Propulsion', 'PropulsionSubsystem'], 11: ['Thermal', 'ThermalSubsystem'], 12: ['Thermal', 'ThermalSubsystem'],
  13: ['Systems', 'AgriculturalSatellite'], 14: ['Payload', 'PayloadSubsystem'], 15: ['Structures', 'StructureSubsystem'], 16: ['AttitudeControl', 'AOCSSubsystem'],
  17: ['Power', 'PowerSubsystem'], 18: ['Communications', 'CommunicationSubsystem'], 19: ['Communications', 'DTSSubsystem'], 20: ['DataHandling', 'OBDHSubsystem'],
  21: ['Communications', 'GNSSSubsystem'], 22: ['Propulsion', 'PropulsionSubsystem'], 23: ['Thermal', 'ThermalSubsystem'], 24: ['Structures', 'MechanismsSubsystem'],
  25: ['Power', 'HarnessSubsystem'], 26: ['DataHandling', 'AgriculturalSatellite'], 27: ['DataHandling', 'AgriculturalSatellite'], 28: ['DataHandling', 'OBDHSubsystem'],
  29: ['DataHandling', 'OBDHSubsystem'], 30: ['DataHandling', 'OBDHSubsystem'], 31: ['Orbit', 'AgriculturalSatellite'], 32: ['Orbit', 'AgriculturalSatellite'],
  33: ['Orbit', 'AgriculturalSatellite'], 34: ['Orbit', 'AgriculturalSatellite'], 35: ['Payload', 'AgriculturalSatellite'], 36: ['Payload', 'PayloadSubsystem'],
  37: ['Payload', 'PayloadSubsystem'], 38: ['Orbit', 'AgriculturalSatellite'], 39: ['Payload', 'PayloadSubsystem'], 40: ['Payload', 'PayloadSubsystem'],
  41: ['Payload', 'PayloadSubsystem'], 42: ['Payload', 'PayloadSubsystem'], 43: ['Payload', 'PayloadSubsystem'], 44: ['Orbit', 'AgriculturalSatellite'],
  45: ['Payload', 'PayloadSubsystem'], 46: ['Payload', 'PayloadSubsystem'], 47: ['Payload', 'PayloadSubsystem'], 48: ['Payload', 'PayloadSubsystem'],
  49: ['Communications', 'CommunicationSubsystem'], 50: ['Communications', 'DTSSubsystem'], 51: ['Communications', 'CommunicationSubsystem'], 52: ['Communications', 'DTSSubsystem'],
  53: ['Communications', 'CommunicationSubsystem'], 54: ['Communications', 'CommunicationSubsystem'], 55: ['Communications', 'DTSSubsystem'], 56: ['Communications', 'GNSSSubsystem'],
  57: ['Communications', 'GNSSSubsystem'], 58: ['Communications', 'GNSSSubsystem'], 59: ['Communications', 'CommunicationAntenna'], 60: ['Communications', 'XBandAntenna'],
  61: ['Communications', 'GNSSAntenna'], 62: ['Communications', 'DTSSubsystem'], 63: ['GroundStation', 'GroundSegment'], 64: ['GroundStation', 'GroundSegment'],
  65: ['GroundStation', 'GroundSegment'], 66: ['GroundStation', 'GroundSegment'], 67: ['Systems', 'AgriculturalSatellite'], 68: ['GroundStation', 'GroundSegment'],
  69: ['Communications', 'CommunicationSubsystem'], 70: ['Systems', 'AgriculturalSatellite'],
};
const nameToComponent = [
  [/ADCS/, 'AOCSSubsystem'], [/DTS/, 'DTSSubsystem'], [/Mechanism/i, 'MechanismsSubsystem'], [/GNSS/, 'GNSSSubsystem'], [/OBC/, 'OBDHSubsystem'],
  [/[Tt]hermal/, 'ThermalSubsystem'], [/TT&C|TTC/, 'CommunicationSubsystem'], [/[Pp]ropulsion/, 'PropulsionSubsystem'], [/[Pp]ayload/, 'PayloadSubsystem'],
  [/[Ss]tructure/, 'StructureSubsystem'], [/[Hh]arness/, 'HarnessSubsystem'], [/[Pp]ower subsystem/, 'PowerSubsystem'],
];
const findComponent = text => (nameToComponent.find(([re]) => re.test(text)) || [])[1];

// Budget requirements: [kind, component (null = use the allocation), sense, value override]
const budgets = {
  SYSREQ_1: ['Reliability', null, 'AtLeast', 0.95], SYSREQ_2: ['Power', null, 'AtLeast'], SYSREQ_13: ['Mass', null, 'AtMost'],
  PAYREQ_1: ['Mass'], PAYREQ_3: ['Power'], PAYREQ_4: ['Power', null, 'AtMost', 34], OBCREQ_01: ['Reliability'], OBCREQ_03: ['Mass'], OBCREQ_05: ['Power', null, 'AtMost', 10],
  TTCREQ_1: ['Reliability'], TTCREQ_17: ['Mass'], TTCREQ_20: ['Mass', 'CommunicationAntenna'], TTCREQ_27: ['Power'],
  DTSREQ_1: ['Reliability'], DTSREQ_12: ['Mass', 'XBandTransmitter'], DTSREQ_15: ['Mass', 'XBandAntenna'],
  GNSSREQ_1: ['Reliability'], GNSSREQ_10: ['Mass'], GNSSREQ_12: ['Mass', 'GNSSAntenna'],
  STREQ_1: ['Reliability'], THEQ_1: ['Reliability'], THEQ_2: ['Power'], THEQ_11: ['Mass'], MechEQ_1: ['Reliability'], MechEQ_1_Mass: ['Mass'],
  PropREQ_2: ['Power'], PropREQ_3: ['Mass'], ADCSREQ_2: ['Power'], ADCSREQ_3: ['Mass'],
PWRREQ_3: ['Power', 'AgriculturalSatellite', 'AtLeast'], PWRREQ_13: ['Mass'], PWRREQ_14: ['Mass', 'HarnessSubsystem'],
};
for (let i = 3; i <= 11; i++) budgets['SYSREQ_' + i] = ['Power'];
for (let i = 14; i <= 25; i++) budgets['SYSREQ_' + i] = ['Mass'];
for (let i = 1; i <= 11; i++) budgets['RELREQ_' + i] = ['Reliability'];
for (let i = 2; i <= 13; i++) budgets['STREQ_' + i] = ['Mass'];
for (let i = 4; i <= 12; i++) budgets['PWRREQ_' + i] = ['Power'];

for (const q of reqs) {
  const prefix = q.id.replace(/^PILOT1-/, '').replace(/-\d+$/, '');
  if (q.level === 'S') {
    const n = +q.id.match(/\d+$/)[0];[q.discipline, q.constrains] = sysAlloc[n];
  } else if (q.level === 'B') {
    if (prefixInfo[prefix]) {
      const [d, comp, antenna] = prefixInfo[prefix]; q.discipline = d; q.constrains = comp;
      if (antenna && /antenna/i.test(q.text)) q.constrains = antenna;
      if (prefix === 'STREQ' || prefix === 'THEQ' || prefix === 'MechEQ') q.constrains = (prefix === 'STREQ' && q.iri !== 'STREQ_1' ? findComponent(q.text) : null) || comp;
      if (q.iri === 'STREQ_7') q.constrains = 'CommunicationSubsystem'; // the statement names TT&C (see the review findings)
    } else {
      q.discipline = sheetDiscipline[q.sheet];
      q.constrains = q.sheet === 'Reliability Reqs' ? findComponent(q.text) : sheetComponent[q.sheet];
      if (q.sheet === 'Power' && /supply the/.test(q.text)) q.constrains = findComponent(q.text.replace(/^The power subsystem shall be able to supply/, '')) || q.constrains;
    }
  }
  const b = budgets[q.iri];
  if (b) {
    const [kind, comp, sense, value] = b;
    q.budgetKind = kind; if (comp) q.constrains = comp;
    q.limitSense = sense || (kind === 'Reliability' ? 'AtLeast' : 'AtMost');
    let v = value;
    if (v === undefined && q.level === 'S' && q.budgetCell) v = Math.round(parseFloat(q.budgetCell) * 1000) / 1000;
    if (v === undefined) {
      const re = kind === 'Mass' ? /(\d+(?:\.\d+)?)\s*kg/i : kind === 'Power' ? /(\d+(?:\.\d+)?)\s*W/ : /(0\.\d+)/;
      const m = q.text.match(re); if (!m) throw new Error('No value in ' + q.iri + ': ' + q.text); v = parseFloat(m[1]);
    }
    q.limitValue = v;
    if (/margin 5%/.test(q.text)) q.margin = 0.05;
  }
  if (q.level !== 'M' && !q.discipline) throw new Error('No discipline for ' + q.iri);
}

// ---------- mission requirements: concern, discipline, activity ----------
const mission = {
  MREQ_1: ['LifetimeConcern', 'Reliability', 'ReliabilityAnalysis'], MREQ_2: ['LaunchConcern', 'Systems', 'SystemsAnalysis'],
  MREQ_3: ['CoverageConcern', 'Orbit', 'OrbitAnalysis'], MREQ_4: ['CoverageConcern', 'Orbit', 'OrbitAnalysis'],
  MREQ_5: ['ImageQualityConcern', 'Payload', 'PayloadAnalysis'], MREQ_6: ['ImageQualityConcern', 'Payload', 'PayloadAnalysis'],
  MREQ_7: ['ImageQualityConcern', 'Orbit', 'OrbitAnalysis'], MREQ_7_Comms: ['DataDeliveryConcern', 'Communications', 'CommunicationsAnalysis'],
  MREQ_8: ['ImageQualityConcern', 'Payload', 'PayloadAnalysis'], MREQ_9: ['DataDeliveryConcern', 'GroundStation', 'GroundStationAnalysis'],
  MREQ_10: ['SustainabilityConcern', 'Propulsion', 'PropulsionAnalysis'], MREQ_11: ['SecurityConcern', 'GroundStation', 'GroundStationAnalysis'],
  MREQ_12: ['LaunchConcern', 'Systems', 'SystemsAnalysis'],
};

// ---------- OML writing ----------
const q = s => '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
const num = v => (Number.isInteger(v) ? v.toFixed(1) : String(v));
const head = (title, desc, iri, prefix, imports) => [
  `@dc:title ${q(title)}`, `@dc:description ${q(desc)}`, `description <${iri}#> as ${prefix} {`,
  '    uses <http://purl.org/dc/elements/1.1/> as dc', '    uses <http://www.w3.org/2000/01/rdf-schema#> as rdfs',
  '    uses <https://www.modelware.io/sierra/base#> as base', '    uses <https://www.modelware.io/sierra/cdf#> as cdf',
  '    uses <https://www.modelware.io/sierra/requirements#> as req',
  ...imports, ''];
function block(r, type, parentPrefix) {
  const lines = [`    @rdfs:label ${q(r.id)}`, `    instance ${r.iri} : ${type} [`, `        base:expression ${q(r.text)}`, `        cdf:sourceId ${q(r.id)}`];
  if (r.rawTrace) lines.push(`        cdf:sourceTrace ${q(r.rawTrace)}`);
  for (const p of r.parentIris || []) lines.push(`        req:derivedFrom ${parentPrefix(p)}${p}`);
  if (r.discipline) lines.push(`        cdf:allocatedTo ctx:${r.discipline}`);
  if (r.constrains) lines.push(`        cdf:constrains components:${r.constrains}`);
  if (r.budgetKind) {
    lines.push(`        cdf:budgetKind ${q(r.budgetKind)}`, `        cdf:limitValue ${num(r.limitValue)}`, `        cdf:limitSense ${q(r.limitSense)}`);
    if (r.margin) lines.push(`        cdf:margin ${r.margin}`);
  }
  if (r.justification) lines.push(`        cdf:justification ${q(r.justification)}`);
  lines.push(`        cdf:provenance ${q(`${SOURCE}, sheet '${r.sheet}', row ${r.row}`)}`, '    ]', '');
  return lines;
}

// Mission requirements
{
  const L = head('Mission Requirements and Allocation',
    'Mission requirements of the Egyptian agricultural Earth observation satellite (PILOT1), imported from the customer requirements document. Each one names the customer concern it serves, the discipline that answers for it and the activity that works on it.',
    'https://cdf.example/mission-analysis/requirements', 'requirements',
    ['    uses <https://www.modelware.io/sierra/stakeholder#> as stakeholder', '    extends <https://cdf.example/mission-analysis/context#> as ctx', '    extends <https://cdf.example/mission-analysis/activities#> as act']);
  for (const r of reqs.filter(x => x.level === 'M')) {
    const [concern, disc, act] = mission[r.iri];
    L.push(`    @rdfs:label ${q(r.id)}`, `    instance ${r.iri} : cdf:MissionRequirement [`, `        base:expression ${q(r.text)}`, `        cdf:sourceId ${q(r.id)}`,
      '        base:priority "High"', '        stakeholder:isStatedBy ctx:Customer', `        req:satisfies ctx:${concern}`,
      `        cdf:allocatedTo ctx:${disc}`, `        cdf:addressedBy act:${act}`,
      `        cdf:provenance ${q(`${SOURCE}, sheet '${r.sheet}', row ${r.row}`)}`, '    ]', '');
  }
  L.push('}', '');
  fs.writeFileSync(path.join(out, 'requirements.oml'), L.join('\n'));
}
// System requirements
{
  const L = head('System Requirements',
    'System requirements of PILOT1, each derived from a mission requirement and allocated to the discipline that answers for it. Budget requirements carry their limit as a number so the budget pages can add them up.',
    'https://cdf.example/system-analysis/system-requirements', 'sysreqs',
    ['    extends <https://cdf.example/mission-analysis/context#> as ctx', '    extends <https://cdf.example/mission-analysis/requirements#> as mreqs',
      '    extends <https://cdf.example/system-analysis/components#> as components']);
  for (const r of reqs.filter(x => x.level === 'S')) L.push(...block(r, 'cdf:SystemRequirement', () => 'mreqs:'));
  L.push('}', '');
  fs.writeFileSync(path.join(out, 'system-requirements.oml'), L.join('\n'));
}
// Subsystem requirements
{
  const sys = new Set(reqs.filter(x => x.level === 'S').map(x => x.iri));
  const L = head('Subsystem Requirements',
    'Subsystem requirements of PILOT1 as written by each discipline team, with the parent identifiers exactly as the source states them. Where the source points at the wrong parent or at one that does not exist, the trace is kept as written and a review finding records it.',
    'https://cdf.example/system-analysis/subsystem-requirements', 'subreqs',
    ['    extends <https://cdf.example/mission-analysis/context#> as ctx', '    extends <https://cdf.example/system-analysis/system-requirements#> as sysreqs',
      '    extends <https://cdf.example/system-analysis/components#> as components']);
  let lastSheet = '';
  for (const r of reqs.filter(x => x.level === 'B')) {
    if (r.sheet !== lastSheet) { L.push(`    // ---------------- Sheet "${r.sheet}" ----------------`, ''); lastSheet = r.sheet; }
    L.push(...block(r, 'cdf:SubsystemRequirement', p => (sys.has(p) ? 'sysreqs:' : '')));
  }
  L.push('}', '');
  fs.writeFileSync(path.join(out, 'subsystem-requirements.oml'), L.join('\n'));
}
const count = l => reqs.filter(x => x.level === l).length;
console.log('mission', count('M'), 'system', count('S'), 'subsystem', count('B'), 'budget', reqs.filter(x => x.budgetKind).length);
console.log('unresolved traces:', reqs.filter(x => x.level === 'B' && x.rawTrace && ((x.rawTrace).match(/PILOT1-[A-Za-z]+-\d+/g) || []).some(p => !byId.has(p))).map(x => x.iri + ' <- ' + x.rawTrace).join('; '));
console.log('orphans:', reqs.filter(x => x.level === 'B' && !x.parentIris.length).map(x => x.iri).join(' '));
console.log('duplicates:', reqs.filter(x => x.iri !== iriOf(x.id)).map(x => x.iri).join(' '));
console.log('constrains missing:', reqs.filter(x => x.level !== 'M' && !x.constrains).map(x => x.iri).join(' '));
