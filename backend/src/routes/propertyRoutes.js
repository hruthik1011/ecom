import { Router } from "express";
import { upload } from "../middleware/upload.js";
import {
  createProperty,
  deleteProperty,
  getProperty,
  listProperties
} from "../controllers/propertyController.js";

const router = Router();

// images[] field name in multipart form
router.post("/", upload.array("images", 10), createProperty);
router.get("/", listProperties);
router.get("/:id", getProperty);
router.delete("/:id", deleteProperty);

export default router;
