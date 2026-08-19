const express = require("express");
const requireAuth = require("../middleware/authMiddleware");
const { createResult, listResults } = require("../controllers/resultController");

const router = express.Router();
router.use(requireAuth);
router.get("/", listResults);
router.post("/", createResult);

module.exports = router;
