const Question = require("../models/Question");

// ========================VIEW==========================
exports.renderCreateQues = async (req, res) => {
  try {
    res.render("questions/create.ejs");
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.renderEditQues = async (req, res) => {
  try {
    const { quizId, questionId } = req.params;
    const ques = await Question.findById(questionId);
    res.render("questions/edit.ejs", { ques: ques });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ========================API==========================

exports.createQuestion = async (req, res) => {
  try {
    let { text, options, keywords, correctAnswerIndex } = req.body;

    // 1. Kiểm tra đầu vào
    if (!text || !options || !keywords || correctAnswerIndex === undefined) {
      return res
        .status(400)
        .json({ message: "You need to fill all information" });
    }

    // 2. Ép kiểu Array nếu dữ liệu gửi lên là string (phòng trường hợp gửi từ form)
    if (!Array.isArray(keywords)) keywords = [keywords];
    if (!Array.isArray(options)) options = [options];

    // 3. QUAN TRỌNG: Lấy ID của người đang đăng nhập từ verifyUser
    // Task 1 & 4 yêu cầu phải lưu author
    const authorId = req.user._id;

    const question = await Question.create({
      text,
      options,
      keywords,
      correctAnswerIndex,
      author: authorId, // Gắn ID tác giả vào đây
    });

    res.status(201).json(question);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllQuestion = async (req, res) => {
  try {
    const questions = await Question.find();
    res.status(200).json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;
    const question = await Question.findById(id);
    res.status(200).json(question);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateQuestion = async (req, res) => {
  try {
    let { text, options, keywords, correctAnswerIndex } = req.body;
    const { id } = req.params;

    if (!Array.isArray(keywords)) {
      keywords = [keywords];
    }

    if (!Array.isArray(options)) {
      options = [options];
    }

    const updateQuestion = await Question.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updateQuestion) {
      res.status(400).json({ message: "Cannot find this question" });
    }

    res.status(201).json(updateQuestion);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteQuestion = await Question.findByIdAndDelete(id);
    if (!deleteQuestion) {
      res.status(400).json({ message: "Cannot find this question" });
    }
    res.status(200).json({ message: "Delete successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
