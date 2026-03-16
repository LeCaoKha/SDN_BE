const router = require("express").Router();
const controller = require("../controllers/questionController");
const { verifyUser, verifyAuthor } = require("../middlewares/authenticate");

// Bất kỳ ai cũng có thể xem
router.get("/", controller.getAllQuestion);
router.get("/:id", controller.getQuestionById);

// Phải đăng nhập mới được tạo câu hỏi (Trở thành Author)
router.post("/", verifyUser, controller.createQuestion);

// CHỈ Author mới được sửa hoặc xóa (Admin không có quyền)
router.put("/:id", verifyUser, verifyAuthor, controller.updateQuestion);
router.delete("/:id", verifyUser, verifyAuthor, controller.deleteQuestion);

module.exports = router;
