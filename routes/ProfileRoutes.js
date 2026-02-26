import express from "express";

import upload from "../middleware/upload.js";
import profileController from "../controller/profileController.js";

const router = express.Router();

router.post(
  "/add",
  upload.fields([
    {
      name: "profileImage",
      maxCount: 1,
    },
    {
      name: "resume",
      maxCount: 1,
    },
    {
      name: "projectImages",
      maxCount: 3,
    },
    {
      name: "introVideo",
      maxCount: 1,
    },
  ]),
  profileController.createProfile,
);


router.get("/allProfiles", profileController.getAllProfile);

router.get("/:id", profileController.profileById);

router.delete("/:id", profileController.deleteProfile);

export default router;