import express from "express";
import {
  addToList,
  removeFromList,
  getSavedLists,
  isInList,
} from "../controllers/list.js";
import { verifyToken } from "../middleware/jwtVerify.js";

const router = express.Router();

router.get("/", verifyToken, getSavedLists);
router.post("/add", verifyToken, addToList);
router.post("/check", verifyToken, isInList);
router.post("/remove", verifyToken, removeFromList);

export default router;
