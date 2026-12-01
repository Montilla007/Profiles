import { Router } from "express";
import {
  getProfile,
  getWebsiteProfile,
} from "../controllers/profileController.js";

const profileRouter = Router();

profileRouter.get("/profile/website", getWebsiteProfile);
profileRouter.get("/profile", getProfile);

export default profileRouter;
