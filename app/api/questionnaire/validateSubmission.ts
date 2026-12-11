const SERVICES = ["full-service", "virtual"] as const;
const VIRTUAL_BUDGETS = ["800-2000", "2000-3800", "3800-5000", "5000+"];
const FULL_BUDGETS = ["300k-plus", "300-550", "550-750", "900k-plus"];
const PROPERTY_STATUSES = ["under-construction", "completed", "remodeling", "not-received", "other"];
const REFERRALS = ["google", "instagram", "facebook", "youtube", "linkedin", "referral"];
const PHONE_COUNTRIES = ["+1", "+52", "+34", "+44", "+33", "+49", "+57", "+54"];
const AREA_KEYS = ["area-living-room", "area-dining-room", "area-kitchen", "area-bedroom", "area-bathroom", "area-office", "area-terrace", "area-outdoor", "area-others"];
const MAX_FILES = 10;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

type SubmissionFile = { name: string; path: string; size: number };
type ValidSubmission = Record<string, unknown> & {
  contactName: string;
  email: string;
  phone: string;
  phoneCountry: string;
  venue: string;
  projectType: "full-service" | "virtual";
  hasNoPlans: boolean;
  files: SubmissionFile[];
  areas: Record<string, string>;
  referralSources: string[];
  propertyStatus: string[];
};
type ValidationResult =
  | { ok: true; value: ValidSubmission }
  | { ok: false; fieldErrors: Record<string, string> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Match an HTML email input without requiring a particular country, TLD or provider.
const EMAIL = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/** Validate the bilingual form contract before Storage, SMTP or analytics calls.
 * File checks concern declared metadata only, not ownership or binary contents.
 * Attribution and analytics classification remain optional and cannot block delivery.
 */
export function validateSubmission(input: unknown): ValidationResult {
  if (!isRecord(input)) return { ok: false, fieldErrors: { body: "Expected an object." } };
  const errors: Record<string, string> = {};
  const text = (key: string, required = false, fallback = ""): string => {
    const raw = input[key];
    if (raw === undefined && !required) return fallback;
    if (typeof raw !== "string") {
      errors[key] = "Expected text.";
      return "";
    }
    const value = raw.trim();
    if (required && !value) errors[key] = "Required.";
    return value;
  };
  const choice = (key: string, options: readonly string[], required = false, fallback = ""): string => {
    const value = text(key, required, fallback);
    if (value && !options.includes(value)) errors[key] = "Invalid option.";
    return value;
  };
  const choices = (key: string, options: readonly string[], required = false): string[] => {
    const raw = input[key];
    if (raw === undefined && !required) return [];
    if (!Array.isArray(raw) || raw.some(value => typeof value !== "string" || !options.includes(value))) {
      errors[key] = "Invalid options.";
      return [];
    }
    if (required && raw.length === 0) errors[key] = "Required.";
    return raw as string[];
  };
  const contactName = text("contactName", true);
  const email = text("email", true);
  if (email && !EMAIL.test(email)) errors.email = "Invalid email.";
  const phone = text("phone", true);
  const venue = text("venue", true);
  const phoneCountry = choice("phoneCountry", PHONE_COUNTRIES, false, "+1");
  if (!phoneCountry) errors.phoneCountry = "Invalid option.";
  const projectType = choice("projectType", SERVICES, true);
  const budgetVirtual = choice("budgetVirtual", VIRTUAL_BUDGETS, projectType === "virtual");
  const budgetFull = choice("budgetFull", FULL_BUDGETS, projectType === "full-service");
  const referralSources = choices("referralSources", REFERRALS, true);
  const propertyStatus = choices("propertyStatus", PROPERTY_STATUSES, projectType === "full-service");
  if (propertyStatus.length > 1) errors.propertyStatus = "Select one option.";
  const propertyStatusOther = text("propertyStatusOther");
  const notes = text("notes");
  const draw = text("draw");
  if (typeof input.hasNoPlans !== "boolean") errors.hasNoPlans = "Expected a boolean.";
  const hasNoPlans = input.hasNoPlans === true;

  const areas: Record<string, string> = {};
  if (input.areas !== undefined && !isRecord(input.areas)) errors.areas = "Invalid areas.";
  if (isRecord(input.areas)) {
    for (const [key, quantity] of Object.entries(input.areas)) {
      if (!AREA_KEYS.includes(key) || typeof quantity !== "string" || !/^\d+$/.test(quantity) || Number(quantity) > 10) {
        errors.areas = "Invalid area quantity.";
      } else {
        areas[key] = String(Number(quantity));
      }
    }
  }
  if (hasNoPlans && !Object.values(areas).some(value => Number(value) > 0)) errors.areas = "Select at least one area.";

  const files: SubmissionFile[] = [];
  if (input.files !== undefined && !Array.isArray(input.files)) errors.files = "Invalid files.";
  if (Array.isArray(input.files)) {
    if (input.files.length > MAX_FILES) errors.files = "Too many files.";
    for (const file of input.files) {
      if (!isRecord(file) || typeof file.name !== "string" || !file.name.trim() ||
          typeof file.path !== "string" || !file.path.trim() || typeof file.size !== "number" ||
          !Number.isSafeInteger(file.size) || file.size < 0 || file.size > MAX_FILE_BYTES) {
        errors.files = "Invalid file metadata.";
      } else {
        files.push({ name: file.name.trim(), path: file.path.trim(), size: file.size });
      }
    }
  }
  if (!hasNoPlans && files.length === 0) errors.files = "Upload at least one plan.";
  if (Object.keys(errors).length) return { ok: false, fieldErrors: errors };
  return {
    ok: true,
    value: { ...input, contactName, email, phone, venue, phoneCountry,
      projectType: projectType as ValidSubmission["projectType"], budgetVirtual, budgetFull,
      referralSources, propertyStatus, propertyStatusOther, notes, draw, hasNoPlans, areas, files },
  };
}
