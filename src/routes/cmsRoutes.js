import { Router } from "express";
import {
  getHomeContent,
  getFaqs,
  getAbout,
  contactUs,
} from "../controllers/cmsController.js";

const router = Router();

router.get("/cms/", getHomeContent);
router.get("/faqs/", getFaqs);
router.get("/about-system/", getAbout);
router.post("/contact-us/", contactUs);

export default router;