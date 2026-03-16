const router = require("express").Router();
const controller = require("../controllers/quizController");
const { verifyUser, verifyAdmin } = require("../middlewares/authenticate");

// Bất kỳ ai cũng có thể xem Quiz
router.get("/", controller.getAllQuiz);
router.get("/:id", controller.getQuizById);
router.get("/:id/populate", controller.getCapitalQuestions);

// CHỈ Admin mới được tạo, sửa, xóa Quiz
router.post("/", verifyUser, verifyAdmin, controller.createQuiz);
router.put("/:id", verifyUser, verifyAdmin, controller.updateQuiz);
router.delete("/:id", verifyUser, verifyAdmin, controller.deleteQuiz);

// Các thao tác thêm câu hỏi vào Quiz cũng chỉ dành cho Admin
router.post(
  "/:id/question",
  verifyUser,
  verifyAdmin,
  controller.createQuestionInQuiz,
);
router.post(
  "/:id/questions",
  verifyUser,
  verifyAdmin,
  controller.createManyQuestionsInQuiz,
);

module.exports = router;
