const Question = require("../models/Question");
const Quiz = require("../models/Quiz");

// ================== VIEW ==================

exports.renderHome = async (req, res) => {
  try {
    const quizzes = await Quiz.find();

    // Bước 1: Render file EJS (quiz/list.ejs) để lấy mã HTML
    // Lưu ý: Phải ghi rõ đuôi .ejs để Express biết dùng engine nào
    res.render("quiz/list.ejs", { quizList: quizzes }, (err, ejsHtml) => {
      if (err) {
        console.error("Lỗi render EJS:", err);
        return res.status(500).send("Render Error");
      }

      // Bước 2: Đổ HTML vừa render được vào layout của Handlebars
      res.render("layouts/main.hbs", {
        body: ejsHtml,
        layout: false,
        pageTitle: "Danh sách Quiz", // Bạn có thể truyền thêm data cho layout HBS ở đây
      });
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.renderCreateQuiz = async (req, res) => {
  try {
    res.render("quiz/create.ejs");
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.renderEditQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await Quiz.findById(id);
    res.render("quiz/edit.ejs", { quiz: quiz });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.renderQuizDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await Quiz.findById(id).populate("questions");
    res.render("quiz/details.ejs", { quiz: quiz });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================== API ==================

exports.createQuiz = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res
        .status(400)
        .json({ message: "You need to fill all information" });
    }

    const quiz = await Quiz.create({
      title,
      description,
    });

    const populateQuiz = await Quiz.findById(quiz._id).populate("questions");

    res.status(201).json(populateQuiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllQuiz = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate("questions");
    res.status(200).json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getQuizById = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await Quiz.findById(id).populate("questions");
    res.status(200).json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    let { title, description, questions } = req.body;
    const { id } = req.params;

    const updateQuiz = await Quiz.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    const populateQuiz = await Quiz.findById(updateQuiz._id).populate(
      "questions",
    );

    if (!updateQuiz) {
      res.status(400).json({ message: "Cannot find this quiz" });
    }

    res.status(201).json(populateQuiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteQuiz = await Quiz.findByIdAndDelete(id);
    if (!deleteQuiz) {
      res.status(400).json({ message: "Cannot find this quiz" });
    }
    res.status(200).json({ message: "Delete successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCapitalQuestions = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate({
      path: "questions",
      match: { keywords: "capital" },
    });
    res.status(200).json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createQuestionInQuiz = async (req, res) => {
  try {
    const question = await Question.create(req.body);
    const quiz = await Quiz.findByIdAndUpdate(req.params.id, {
      $push: { questions: question._id },
    });
    const populateQuiz = await Quiz.findById(quiz._id).populate("questions");
    res.status(201).json(populateQuiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createManyQuestionsInQuiz = async (req, res) => {
  try {
    const questions = await Question.insertMany(req.body);
    const questionsIds = await questions.map((q) => q._id);
    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      {
        $push: { questions: { $each: questionsIds } },
      },
      { new: true },
    );
    res.status(200).json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
