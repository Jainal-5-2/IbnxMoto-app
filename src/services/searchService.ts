import {
  getAllErrorCodes, getAllMaintenance, getAllMotorcycles, getAllProblems, getBrand, getBrands,
  getCategory, getMotorcycle, getMotorcycleLabel,
} from './dataService';

export type SearchKind = 'brand' | 'motorcycle' | 'problem' | 'maintenance' | 'errorCode';
export interface SearchResult {
  kind: SearchKind; id: string; title: string; subtitle: string; motorcycleId?: string; score: number;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

interface Entry { kind: SearchKind; id: string; title: string; subtitle: string; motorcycleId?: string; text: string }
let index: Entry[] | null = null;

function build(): Entry[] {
  const out: Entry[] = [];
  getBrands().forEach((b) => out.push({ kind: 'brand', id: b.id, title: b.name, subtitle: 'Brand', text: norm(`${b.name} ${b.description ?? ''}`) }));
  getAllMotorcycles().forEach((m) => out.push({
    kind: 'motorcycle', id: m.id, title: getMotorcycleLabel(m),
    subtitle: m.isGeneral ? 'General guidance' : `${m.category}${m.displacementCc ? ` · ${m.displacementCc} cc` : ''}`,
    text: norm(`${getMotorcycleLabel(m)} ${m.category} ${m.displacementCc ?? ''}`),
  }));
  getAllProblems().forEach((p) => {
    const bike = getMotorcycle(p.motorcycleIds[0]);
    out.push({
      kind: 'problem', id: p.id, title: p.title,
      subtitle: `${getCategory(p.categoryId)?.name ?? ''}${bike ? ` · ${bike.isGeneral ? getBrand(bike.brandId)?.name + ' (general)' : bike.name}` : ''}`,
      motorcycleId: p.motorcycleIds[0],
      text: norm(`${p.title} ${p.description} ${p.symptoms.join(' ')} ${p.possibleCauses.join(' ')} ${p.keywords.join(' ')} ${getMotorcycleLabel(bike!)}`),
    });
  });
  getAllMaintenance().forEach((t) => out.push({
    kind: 'maintenance', id: t.id, title: t.title, subtitle: 'Maintenance', text: norm(`${t.title} ${t.summary} ${t.steps.join(' ')}`),
  }));

  getAllErrorCodes().forEach((e) => {
    const bike = e.motorcycleIds.length ? getMotorcycle(e.motorcycleIds[0]) : undefined;
    const subtitleParts = [
      e.system,
      bike ? (bike.isGeneral ? `${getBrand(bike.brandId)?.name ?? ''} (general)` : bike.name) : null,
    ].filter(Boolean);
    out.push({
      kind: 'errorCode',
      id: e.id,
      title: `${e.code} \u2014 ${e.title}`,
      subtitle: subtitleParts.join(' \u00B7 ') || 'Error code',
      motorcycleId: e.motorcycleIds[0],
      text: norm(
        `${e.code} ${e.title} ${e.system ?? ''} ${e.blinkPattern ?? ''} ${e.description} ` +
        `${e.symptoms.join(' ')} ${e.possibleCauses.join(' ')} ${e.keywords.join(' ')} ` +
        `${bike ? getMotorcycleLabel(bike) : ''}`
      ),
    });
  });

  return out;
}

/** Offline search: every word typed must appear somewhere in a record. Title matches rank higher. */
export function search(query: string, kind?: SearchKind): SearchResult[] {
  const words = norm(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  if (!index) index = build();
  const results: SearchResult[] = [];
  index.forEach((e) => {
    if (kind && e.kind !== kind) return;
    if (!words.every((w) => e.text.includes(w))) return;
    const title = norm(e.title);
    let score = 1;
    words.forEach((w) => { if (title.includes(w)) score += 3; if (title.startsWith(w)) score += 2; });
    results.push({ kind: e.kind, id: e.id, title: e.title, subtitle: e.subtitle, motorcycleId: e.motorcycleId, score });
  });
  return results.sort((a, b) => b.score - a.score).slice(0, 60);
}
