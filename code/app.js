const express = require("express");
const app = express();
const PORT = 3000;

// Set view engine
app.set("view engine", "ejs");

// Static folder
app.use(express.static("public"));

// Given Data
const courses = [
  { id: 1, name: "MERN Stack", duration: "6 Months", fees: 25000 },
  { id: 2, name: "Python Full Stack", duration: "5 Months", fees: 20000 },
  { id: 3, name: "Java Development", duration: "4 Months", fees: 18000 }
];


// Routes

// Home
app.get("/", (req, res) => {
  res.render("home", { total: courses.length });
});

// Courses List
app.get("/courses", (req, res) => {
  res.render("courses", { courses });
});

// Course Details (Route Parameter)
app.get("/course/:id", (req, res) => {
  const id = req.params.id;
  const course = courses.find(c => c.id == id);

  res.render("course-details", { course });
});

// About Page
app.get("/about", (req, res) => {
  res.render("about");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
