export type ReviewStatus = 'draft' | 'reviewed' | 'published';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Source { id: string; title: string; publisher: string; url: string; type: string; lastChecked: string }
export interface Brand { id: string; name: string; description?: string }
export interface Category { id: string; name: string }
export interface Spec { label: string; value: string }

export interface Motorcycle {
  id: string; brandId: string; name: string; variant: string | null; category: string;
  displacementCc: number | null; displacementNote?: string; supportedYears: number[] | null;
  yearNote?: string; isGeneral: boolean; specs: Spec[]; sourceIds: string[]; reviewStatus: ReviewStatus;
}

export interface Problem {
  id: string; title: string; categoryId: string; motorcycleIds: string[]; description: string;
  symptoms: string[]; possibleCauses: string[]; diagnosticSteps: string[]; solutions: string[];
  difficulty: Difficulty; tools: string[]; warnings: string[]; relatedProblemIds: string[];
  keywords: string[]; sourceIds: string[]; reviewStatus: ReviewStatus;
}

export interface FlowOption { label: string; next: { questionId?: string; resultId?: string } }
export interface FlowQuestion { id: string; text: string; helper?: string; options: FlowOption[] }
export interface FlowResult {
  id: string; type: 'possibleCauses' | 'stop'; title: string; summary: string;
  causes: { text: string; why?: string }[]; checks: string[]; recommendedAction: string;
  problemIds: string[]; mechanicAdvised: boolean;
}
export interface DiagnosisFlow {
  id: string; title: string; description: string; motorcycleIds: string[]; startQuestionId: string;
  questions: FlowQuestion[]; results: FlowResult[]; sourceIds: string[]; reviewStatus: ReviewStatus;
}

export interface MaintenanceTopic {
  id: string; title: string; motorcycleIds: string[]; difficulty: Difficulty; summary: string;
  steps: string[]; specs: Spec[]; intervalNote: string; warnings: string[]; sourceIds: string[];
  reviewStatus: ReviewStatus;
}

export interface Mechanic {
  id: string; name: string; phone?: string; address?: string; area?: string; services?: string[];
  hours?: string; notes?: string; source?: string; lastVerified?: string;
}
export interface MechanicDirectory {
  meta: { coverageArea: string | null; lastVerified: string | null; note: string };
  listings: Mechanic[];
}

export interface ErrorCode {
  id: string;
  code: string;
  title: string;
  system?: string;
  blinkPattern?: string;
  motorcycleIds: string[];
  description: string;
  symptoms: string[];
  possibleCauses: string[];
  diagnosticSteps: string[];
  solutions: string[];
  difficulty: Difficulty;
  tools: string[];
  warnings: string[];
  relatedProblemIds: string[];
  keywords: string[];
  mechanicAdvised?: boolean;
  sourceIds: string[];
  reviewStatus: ReviewStatus;
}

export type FavoriteType = 'motorcycle' | 'problem' | 'maintenance' | 'errorCode';
export interface FavoriteItem { type: FavoriteType; id: string }

export type RootStackParamList = {
  Tabs: undefined;
  BrandList: undefined;
  MotorcycleList: { brandId: string };
  MotorcycleDetails: { motorcycleId: string };
  ProblemCategory: { motorcycleId: string };
  ProblemList: { motorcycleId: string; categoryId?: string };
  ProblemDetails: { problemId: string; motorcycleId?: string };
  DiagnosisQuestion: { flowId: string; motorcycleId: string };
  DiagnosisResults: { flowId: string; resultId: string; motorcycleId: string };
  MaintenanceList: { motorcycleId?: string };
  MaintenanceDetails: { topicId: string };
  ErrorCodeList: { motorcycleId?: string };
  ErrorCodeDetails: { errorCodeId: string; motorcycleId?: string };
  MechanicDirectory: undefined;
  MechanicDetails: { mechanicId: string };
  Settings: undefined;
};

export type TabParamList = { Home: undefined; Diagnose: undefined; Search: undefined; Favorites: undefined };
