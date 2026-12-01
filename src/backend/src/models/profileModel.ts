export interface PublicProfile {
  name?: string;
  headline?: string;
  photoUrl?: string;
  biography?: string;
  skills?: string[];
  certificates?: string[];
  resumeUrl?: string;
  socialLinks?: Record<string, string>;
  contactDetails?: Record<string, string>;
}

type SheetRow = string[];

const PUBLIC_STRING_FIELDS = new Set([
  "name",
  "headline",
  "photoUrl",
  "biography",
  "resumeUrl",
] as const);

const PUBLIC_ARRAY_FIELDS = new Set(["skills", "certificates"] as const);
const PUBLIC_OBJECT_FIELDS = new Set(["socialLinks", "contactDetails"] as const);

function normalizeFieldName(value: string): string {
  const normalized = value.trim().toLowerCase();
  const names: Record<string, string> = {
    name: "name",
    headline: "headline",
    photo: "photoUrl",
    photourl: "photoUrl",
    "photo url": "photoUrl",
    biography: "biography",
    bio: "biography",
    skills: "skills",
    certificates: "certificates",
    certs: "certificates",
    resume: "resumeUrl",
    resumeurl: "resumeUrl",
    "resume url": "resumeUrl",
    social: "socialLinks",
    sociallinks: "socialLinks",
    "social links": "socialLinks",
    contact: "contactDetails",
    contactdetails: "contactDetails",
    "contact details": "contactDetails",
  };

  return names[normalized] ?? "";
}

function parseString(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function parseUrl(value: string | undefined): string | undefined {
  const trimmed = parseString(value);
  if (!trimmed) return undefined;

  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

function parseArray(value: string | undefined): string[] | undefined {
  const trimmed = parseString(value);
  if (!trimmed) return undefined;

  if (trimmed.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        const values = parsed
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim())
          .filter(Boolean);
        return values.length ? values : undefined;
      }
    } catch {
      return undefined;
    }
  }

  const values = trimmed.split(",").map((item) => item.trim()).filter(Boolean);
  return values.length ? values : undefined;
}

function parseObject(value: string | undefined): Record<string, string> | undefined {
  const trimmed = parseString(value);
  if (!trimmed) return undefined;

  try {
    const parsed: unknown = JSON.parse(trimmed);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return undefined;

    const result: Record<string, string> = {};
    for (const [key, item] of Object.entries(parsed)) {
      if (typeof item === "string" && item.trim()) {
        result[key.trim()] = item.trim();
      }
    }
    return Object.keys(result).length ? result : undefined;
  } catch {
    return undefined;
  }
}

function profileFromValues(values: Map<string, string>): PublicProfile {
  const profile: PublicProfile = {};

  for (const field of PUBLIC_STRING_FIELDS) {
    const value = field === "photoUrl" || field === "resumeUrl"
      ? parseUrl(values.get(field))
      : parseString(values.get(field));
    if (value) Object.assign(profile, { [field]: value });
  }

  for (const field of PUBLIC_ARRAY_FIELDS) {
    const value = parseArray(values.get(field));
    if (value) Object.assign(profile, { [field]: value });
  }

  for (const field of PUBLIC_OBJECT_FIELDS) {
    const value = parseObject(values.get(field));
    if (value) Object.assign(profile, { [field]: value });
  }

  return profile;
}

function profileFromKeyValueRows(rows: SheetRow[]): PublicProfile {
  const values = new Map<string, string>();

  for (const row of rows) {
    const field = normalizeFieldName(row[0] ?? "");
    if (field) values.set(field, row.slice(1).join(", ").trim());
  }

  return profileFromValues(values);
}

function profileFromTableRows(rows: SheetRow[]): PublicProfile {
  if (!rows.length) return {};

  const values = new Map<string, string>();
  const headers = rows[0] ?? [];
  const row = rows[1] ?? [];

  headers.forEach((header, index) => {
    const field = normalizeFieldName(header);
    if (field) values.set(field, row[index]?.trim() ?? "");
  });

  return profileFromValues(values);
}

export function parsePublicProfile(rows: SheetRow[]): PublicProfile {
  const firstRow = rows[0] ?? [];
  const firstCell = normalizeFieldName(firstRow[0] ?? "");
  const secondValue = firstRow[1]?.trim() ?? "";
  const secondCell = normalizeFieldName(secondValue);
  const recognizedKeyCount = rows.filter((row) => normalizeFieldName(row[0] ?? "")).length;

  if (
    (firstCell && secondValue && !secondCell) ||
    (!firstCell && recognizedKeyCount > 0)
  ) {
    return profileFromKeyValueRows(rows);
  }

  return profileFromTableRows(rows);
}
