// middlewares/authenticate.js
const jwt = require("jsonwebtoken");
const Question = require("../models/Question");

/**
 * 1. Middleware xác thực Token
 */
exports.verifyUser = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("Auth Header nhận được: ", authHeader); // Log 1

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new Error("No authorization header"));
    }

    const token = authHeader.split(" ")[1];
    console.log("Token cắt ra được: ", token); // Log 2

    // Lấy secret trực tiếp ở đây để tránh bị undefined
    const secret = process.env.JWT_SECRET;
    console.log("Secret Key dùng để verify: ", secret); // Log 3

    const decoded = jwt.verify(token, secret);
    console.log("Kết quả Decoded thành công: ", decoded); // Log 4

    req.user = decoded;
    next();
  } catch (err) {
    // CỰC KỲ QUAN TRỌNG: Log lỗi ở đây để biết tại sao verify thất bại
    console.error("LỖI VERIFY TOKEN:", err.message);

    err.status = 401;
    err.message = "You are not authenticated! - " + err.message;
    next(err);
  }
};

/**
 * 2. Middleware xác thực quyền Admin
 */
exports.verifyAdmin = (req, res, next) => {
  // Kiểm tra req.user tồn tại và admin === true
  if (req.user && req.user.admin === true) {
    return next();
  }

  const err = new Error("You are not authorized to perform this operation!");
  err.status = 403;
  next(err);
};

/**
 * 3. Middleware xác thực tác giả bài viết (Author)
 */
exports.verifyAuthor = async (req, res, next) => {
  try {
    const questionId = req.params.questionId || req.params.id;

    const question = await Question.findById(questionId);
    if (!question) {
      const err = new Error("Question not found");
      err.status = 404;
      return next(err);
    }

    // Lấy ID người dùng từ token (Xử lý linh hoạt cả _id hoặc userId)
    const currentUserId = req.user._id || req.user.userId;

    if (!currentUserId) {
      const err = new Error("User ID not found in token");
      err.status = 401;
      return next(err);
    }

    // So sánh ObjectId dưới dạng chuỗi
    const isAuthor = question.author.toString() === currentUserId.toString();

    if (isAuthor) {
      return next();
    }

    const err = new Error("You are not the author of this question");
    err.status = 403;
    next(err);
  } catch (err) {
    console.error("Lỗi verifyAuthor:", err.message);
    err.status = 500;
    next(err);
  }
};
