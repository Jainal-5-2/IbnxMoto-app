import { ImageSourcePropType } from 'react-native';
import { ALLOWED_STATUSES } from '../config';
import {
  Brand, Category, DiagnosisFlow, ErrorCode, FlowResult, MaintenanceTopic, Mechanic,
  MechanicDirectory, Motorcycle, Problem, Source,
} from '../types';

const allowed = (r: { reviewStatus: string }) => ALLOWED_STATUSES.includes(r.reviewStatus);

// All reference data is bundled JSON. Screens must go through this service.
const brandsRaw: Brand[] = require('../data/brands.json');
const categoriesRaw: Category[] = require('../data/problem-categories.json');
const motorcyclesRaw: Motorcycle[] = require('../data/motorcycles.json');
const problemsRaw: Problem[] = require('../data/problems');
const flowsRaw: DiagnosisFlow[] = require('../data/diagnosis-flows');
const maintenanceRaw: MaintenanceTopic[] = require('../data/maintenance.json');
const sourcesRaw: Source[] = require('../data/sources.json');
const mechanicsRaw: MechanicDirectory = require('../data/mechanics.json');
const errorCodesRaw: ErrorCode[] = require('../data/error_codes');
const errorCodes = errorCodesRaw.filter(allowed);


// Only reviewed/published (and drafts, if enabled in config.ts) troubleshooting content is used.
const problems = problemsRaw.filter(allowed);
const flows = flowsRaw.filter(allowed);
const maintenance = maintenanceRaw.filter(allowed);

export const getBrands = () => brandsRaw;
export const getBrand = (id: string) => brandsRaw.find((b) => b.id === id);
export const getCategories = () => categoriesRaw;
export const getCategory = (id: string) => categoriesRaw.find((c) => c.id === id);
export const getAllMotorcycles = () => motorcyclesRaw;
export const getMotorcyclesByBrand = (brandId: string) => motorcyclesRaw.filter((m) => m.brandId === brandId);
export const getMotorcycle = (id: string) => motorcyclesRaw.find((m) => m.id === id);
export const getMotorcycleLabel = (m: Motorcycle) => {
  const brand = getBrand(m.brandId)?.name ?? '';
  return `${brand} ${m.name}${m.variant ? ` (${m.variant})` : ''}`.trim();
};

export const getAllProblems = () => problems;
export const getProblem = (id: string) => problems.find((p) => p.id === id);
export const getProblemsForMotorcycle = (motorcycleId: string, categoryId?: string) =>
  problems.filter((p) => p.motorcycleIds.includes(motorcycleId) && (!categoryId || p.categoryId === categoryId));
export const getCategoriesForMotorcycle = (motorcycleId: string) => {
  const used = new Set(getProblemsForMotorcycle(motorcycleId).map((p) => p.categoryId));
  return categoriesRaw.filter((c) => used.has(c.id));
};

export const getAllFlows = () => flows;
export const getFlow = (id: string) => flows.find((f) => f.id === id);
export const getFlowsForMotorcycle = (motorcycleId: string) => flows.filter((f) => f.motorcycleIds.includes(motorcycleId));
export const getFlowResult = (flowId: string, resultId: string): FlowResult | undefined =>
  getFlow(flowId)?.results.find((r) => r.id === resultId);

export const getAllMaintenance = () => maintenance;
export const getMaintenanceTopic = (id: string) => maintenance.find((m) => m.id === id);
export const getMaintenanceForMotorcycle = (motorcycleId?: string) =>
  motorcycleId ? maintenance.filter((m) => m.motorcycleIds.includes(motorcycleId)) : maintenance;

export const getSource = (id: string) => sourcesRaw.find((s) => s.id === id);
export const getSources = (ids: string[]): Source[] => ids.map(getSource).filter(Boolean) as Source[];

export const getMechanicMeta = () => mechanicsRaw.meta;
export const getMechanics = (): Mechanic[] => mechanicsRaw.listings;
export const getMechanic = (id: string) => mechanicsRaw.listings.find((m) => m.id === id);

/** Counts used on the About screen. */
export const getDataStats = () => ({
  brands: brandsRaw.length, motorcycles: motorcyclesRaw.length, problems: problems.length,
  flows: flows.length, maintenance: maintenance.length,
  errorCodes: errorCodes.length,
  mechanics: mechanicsRaw.listings.length,
  draftProblems: problems.filter((p) => p.reviewStatus === 'draft').length,
  draftErrorCodes: errorCodes.filter((e) => e.reviewStatus === 'draft').length,
});

/** Lightweight reference check run once at startup. Returns a list of problems found. */
export function checkDataReferences(): string[] {
  const issues: string[] = [];
  const bikeIds = new Set(motorcyclesRaw.map((m) => m.id));
  const catIds = new Set(categoriesRaw.map((c) => c.id));
  const brandIds = new Set(brandsRaw.map((b) => b.id));
  const probIds = new Set(problemsRaw.map((p) => p.id));
  motorcyclesRaw.forEach((m) => { if (!brandIds.has(m.brandId)) issues.push(`Motorcycle ${m.id}: unknown brand`); });
  problemsRaw.forEach((p) => {
    if (!catIds.has(p.categoryId)) issues.push(`Problem ${p.id}: unknown category`);
    p.motorcycleIds.forEach((m) => { if (!bikeIds.has(m)) issues.push(`Problem ${p.id}: unknown motorcycle ${m}`); });
  });
  flowsRaw.forEach((f) => {
    f.motorcycleIds.forEach((m) => { if (!bikeIds.has(m)) issues.push(`Flow ${f.id}: unknown motorcycle ${m}`); });
    f.results.forEach((r) => r.problemIds.forEach((p) => { if (!probIds.has(p)) issues.push(`Flow ${f.id}: unknown problem ${p}`); }));
  });
  maintenanceRaw.forEach((m) => m.motorcycleIds.forEach((b) => { if (!bikeIds.has(b)) issues.push(`Maintenance ${m.id}: unknown motorcycle ${b}`); }));

  errorCodesRaw.forEach((e) => {
    e.motorcycleIds.forEach((m) => { if (!bikeIds.has(m)) issues.push(`ErrorCode ${e.id}: unknown motorcycle ${m}`); });
    e.relatedProblemIds.forEach((p) => { if (!probIds.has(p)) issues.push(`ErrorCode ${e.id}: unknown problem ${p}`); });
  });

  return issues;
}

export const getAllErrorCodes = () => errorCodes;
export const getErrorCode = (id: string) => errorCodes.find((e) => e.id === id);
export const getErrorCodesForMotorcycle = (motorcycleId?: string) =>
  motorcycleId ? errorCodes.filter((e) => e.motorcycleIds.includes(motorcycleId)) : errorCodes;

export const MOTORCYCLE_IMAGES: Record<string, ImageSourcePropType> = {
  "honda-click-125i-ph": require('../../assets/motorcycles/honda-click-125i-ph.jpeg'),
  "honda-general": require('../../assets/honda.png'),
  "yamaha-mio-i-125": require('../../assets/motorcycles/yamaha-mio-i-125.jpeg'),
  "yamaha-aerox-155": require('../../assets/motorcycles/yamaha-aerox-155.jpeg'),
  "yamaha-general": require('../../assets/yamaha.png'),
  "suzuki-raider-r150-fi": require('../../assets/motorcycles/suzuki-raider-r150-fi.png'),
  "suzuki-burgman-street": require('../../assets/motorcycles/suzuki-burgman-street.png'),
  "kawasaki-rouser-ns125-fi": require('../../assets/motorcycles/kawasaki-rouser-ns125-fi.png'),
  "kawasaki-barako-ii": require('../../assets/motorcycles/kawasaki-barako-ii.png'),
  "honda-beat-fi": require('../../assets/motorcycles/honda-beat-fi.png'),
  "honda-adv160": require('../../assets/motorcycles/honda-adv160.png'),
  "honda-pcx160": require('../../assets/motorcycles/honda-pcx160.png'),
  "honda-xrm125-ds": require('../../assets/motorcycles/honda-xrm125-ds.png'),
  "honda-tmx125-alpha": require('../../assets/motorcycles/honda-tmx125-alpha.png'),
  "yamaha-nmax-155": require('../../assets/motorcycles/yamaha-nmax-155.png'),
  "yamaha-sniper-155": require('../../assets/motorcycles/yamaha-sniper-155.png'),
  "yamaha-mio-gravis": require('../../assets/motorcycles/yamaha-mio-gravis.jpeg'),
  "yamaha-mio-fazzio": require('../../assets/motorcycles/yamaha-mio-fazzio.jpeg'),
  "suzuki-smash-115": require('../../assets/motorcycles/suzuki-smash-115.jpeg'),
  "suzuki-skydrive-sport": require('../../assets/motorcycles/suzuki-skydrive-sport.jpeg'),
  "kawasaki-ct100": require('../../assets/motorcycles/kawasaki-ct100.jpeg'),
};