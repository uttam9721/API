import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  blockUser,
  unblockUser,
  getBlockedUsers,
  reportUser,
} from "../controllers/userAction.controller.js";

const router = express.Router();

router.post("/block/:id", protect, blockUser);
router.post("/unblock/:id", protect, unblockUser);
router.get("/blocked", protect, getBlockedUsers);
router.post("/report/:id", protect, reportUser);

export default router;
