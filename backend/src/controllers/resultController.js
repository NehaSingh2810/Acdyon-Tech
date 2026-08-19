const InterviewResult = require("../models/InterviewResult");

async function createResult(req, res) {
  try {
    const { type, category, score, total, percentage, subjectScores } = req.body;
    if (!type || !category || score === undefined || !total || percentage === undefined) {
      return res.status(400).json({ success: false, message: "Result fields are required." });
    }
    const result = await InterviewResult.create({
      userId: req.user.userId,
      type,
      category,
      score,
      total,
      percentage,
      subjectScores,
    });
    return res.status(201).json({ success: true, result });
  } catch (error) {
    console.error("Result creation error:", error);
    return res.status(500).json({ success: false, message: "Unable to save interview result." });
  }
}

async function listResults(req, res) {
  try {
    const results = await InterviewResult.find({ userId: req.user.userId }).sort({ createdAt: -1 }).limit(50);
    return res.json({ success: true, results });
  } catch (error) {
    console.error("Result loading error:", error);
    return res.status(500).json({ success: false, message: "Unable to load interview history." });
  }
}

module.exports = { createResult, listResults };
