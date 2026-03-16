const router = require("express").Router();
const controller = require("../controllers/quizController");
const quesController = require("../controllers/questionController");

router.get("/", controller.renderHome);
router.get("/quiz/:id", controller.renderQuizDetail);
router.get("/quiz/create", controller.renderCreateQuiz);
router.get("/quiz/edit/:id", controller.renderEditQuiz);
router.get("/quiz/:id/question/create", quesController.renderCreateQues);
router.get(
  "/quiz/:quizId/question/:questionId/edit",
  quesController.renderEditQues,
);

module.exports = router;
