import { HttpError } from "../errors/HttpError.js";
import { parsePublicProfile, type PublicProfile } from "../models/profileModel.js";

const PROFILE_UNAVAILABLE = "Profile data is unavailable.";

function getApiToken(): string {
  const token = process.env.API_TOKEN?.trim();
  if (!token) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE);
  }
  return token;
}

function isSheetRow(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((cell) => typeof cell === "string");
}

function getWebAppUrl(): URL {
  const configuredUrl = process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim();
  if (!configuredUrl) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE);
  }

  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== "https:" || url.hostname !== "script.google.com") {
      throw new Error("Invalid Apps Script URL.");
    }
    return url;
  } catch {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE);
  }
}

async function fetchProfileRows(): Promise<string[][]> {
  const url = getWebAppUrl();
  url.searchParams.set("token", getApiToken());

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
    });
  } catch (cause) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE, cause);
  }

  if (!response.ok) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE);
  }

  let rows: unknown;
  try {
    rows = await response.json();
  } catch (cause) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE, cause);
  }

  if (!Array.isArray(rows) || !rows.every(isSheetRow)) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", PROFILE_UNAVAILABLE);
  }

  return rows;
}

export async function fetchProfileData(): Promise<Record<string, string>> {
  const rows = await fetchProfileRows();
  const entries = rows
    .map(([field, ...values]) => [
      field?.trim() ?? "",
      values.join(", ").trim(),
    ] as const)
    .filter(([field, value]) => field && value);

  return Object.fromEntries(entries);
}

export async function fetchWebsiteProfile(): Promise<PublicProfile> {
  return parsePublicProfile(await fetchProfileRows());
}
