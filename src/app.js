const express = require("express");
const cors = require("cors");
const path = require("path");
const questionRoute = require("./routes/questionRoute");
const quizRoute = require("./routes/quizRoute");
const viewRoute = require("./routes/index");
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");

const { engine } = require("express-handlebars");
const ejs = require("ejs");

const app = express();

app.use(cors());

// middleware để nhận form data
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Handlebars (layout + partials)
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
    defaultLayout: "main",
  }),
);

app.engine("ejs", ejs.renderFile);

// EJS (views content)
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

app.use("/api/questions", questionRoute);
app.use("/api/quizzes", quizRoute);
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/", viewRoute);

module.exports = app;
