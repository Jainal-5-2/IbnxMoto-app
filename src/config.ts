// Central app settings.
export const APP_NAME = 'IbnxMoto';

// While building the pilot, draft records are shown (with a "Draft" badge).
// Set to false before a production release so only reviewed/published records ship.
export const SHOW_DRAFT_RECORDS = true;

export const ALLOWED_STATUSES: string[] = SHOW_DRAFT_RECORDS
  ? ['draft', 'reviewed', 'published']
  : ['reviewed', 'published'];

export const DISCLAIMER =
  'IbnxMoto is a reference aid. It shows possible causes, not confirmed faults, and cannot replace your manufacturer\'s owner\'s manual or a professional inspection.';
