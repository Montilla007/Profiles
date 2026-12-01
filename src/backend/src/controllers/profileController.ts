import type { RequestHandler } from "express";
import { HttpError } from "../errors/HttpError.js";
import {
  fetchProfileData,
  fetchWebsiteProfile,
} from "../services/googleSheetsService.js";

export const getProfile: RequestHandler = async (_req, res) => {
  const profile = await fetchProfileData();
  if (!Object.keys(profile).length) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", "Profile data is unavailable.");
  }

  res.status(200).json({
    status: "success",
    data: profile,
  });
};

export const getWebsiteProfile: RequestHandler = async (_req, res) => {
  const profile = await fetchWebsiteProfile();
  if (!Object.keys(profile).length) {
    throw new HttpError(503, "PROFILE_UNAVAILABLE", "Profile data is unavailable.");
  }

  res.status(200).json({
    status: "success",
    data: profile,
  });
};
