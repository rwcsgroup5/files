// Reads this week's harvest from plukcsa.nl and writes site/harvest.json.
// Runs weekly via .github/workflows/update-harvest.yml (Node 20+, no packages needed).
import { writeFileSync, readFileSync } from 'node:fs';

const BASE = 'https://plukcsa.nl';
const OUT = 'site/harvest.json';

const html = await (await fetch(`${BASE}/Pluk-Fruittuin-Harvest`)).text();
const m = html.match(/filter_tags\\?"\s*:\s*\\?"([^"\\]*)/);
if (!m) throw new Error('Could not find the crop list on the harvest page (page layout may have changed).');

const tags = m[1].split(',').map(t => t.trim()).filter(Boolean)
  .map(t => encodeURIComponent(t.replace(/\s+/g, '-'))).join(',');
const items = await (await fetch(`${BASE}/_api/v0/thumbnails/plukcsa?tags=${tags}`)).json();
if (!Array.isArray(items) || items.length === 0) throw new Error('Harvest list came back empty; keeping the old file.');

const crops = items.map(i => ({ project_url: String(i.project_url || i.url || ''), title_no_html: String(i.title_no_html || i.title || '') }));

let old = '';
try { old = JSON.stringify(JSON.parse(readFileSync(OUT, 'utf8')).crops); } catch {}
if (old === JSON.stringify(crops)) { console.log('Harvest unchanged.'); process.exit(0); }

writeFileSync(OUT, JSON.stringify({ updated: new Date().toISOString(), source: `${BASE}/Pluk-Fruittuin-Harvest`, crops }, null, 1) + '\n');
console.log(`Wrote ${crops.length} crops:`, crops.map(c => c.project_url).join(', '));
