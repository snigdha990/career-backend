const express = require("express");
const QuizResult = require("../models/QuizResponse");
const User = require("../models/User");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId, answers } = req.body;

    if (!userId || !answers) {
      return res.status(400).json({
        error: "User ID and answers are required",
      });
    }

    const existingResult = await QuizResult.findOne({ userId });

    if (existingResult) {
      return res.status(400).json({
        error: "You have already completed the quiz",
      });
    }

    let career = "General Career";

    if (answers[1] === "Web Development")
      career = "Web Developer";

    else if (answers[1] === "Data Science/AI")
      career = "Data Scientist";

    else if (answers[1] === "Mobile Apps")
      career = "Mobile App Developer";

    else if (answers[1] === "Cloud Computing")
      career = "Cloud Engineer";

    const quizResult = new QuizResult({
      userId,
      answers,
      career,
    });

    await quizResult.save();

    res.status(201).json({ career });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const result = await QuizResult.findOne({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    if (!result) {
      return res.status(404).json({
        error: "No quiz result found",
      });
    }

    res.json(result);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

router.get("/admin/users", async (req, res) => {
  try {

    const results = await QuizResult.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    // REMOVE UNKNOWN USERS
    const users = results
      .filter((item) => item.userId)
      .map((item) => ({
        id: item._id,
        name: item.userId.name,
        email: item.userId.email,
        career: item.career || "Not Selected",
      }));

    res.status(200).json(users);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;