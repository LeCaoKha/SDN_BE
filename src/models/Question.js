const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true, // Sửa 'require' thành 'required' (Mongoose dùng required)
      trim: true,
    },
    // BẮT BUỘC: Thêm author để liên kết với User (Theo Task 1)
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (v) {
          return v.length >= 2;
        },
        message: "A question must have at least 2 options",
      },
    },
    keywords: {
      type: [String],
      required: false,
      trim: true,
    },
    correctAnswerIndex: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
); // Nên thêm timestamps để biết thời gian tạo

module.exports = mongoose.model("Question", QuestionSchema);
