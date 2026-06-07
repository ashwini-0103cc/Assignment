const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let students = [
  {
    id: 1,
    name: "John",
    course: "React"
  },
  {
    id: 2,
    name: "Sarah",
    course: "Node"
  }
];


// GET

app.get("/students", (req, res) => {
  res.json(students);
});


// POST

app.post("/students", (req, res) => {

  const student = {
    id: Date.now(),
    ...req.body
  };

  students.push(student);

  res.json({
    message: "Student Added",
    student
  });
});


// PUT

app.put("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  students = students.map((student) =>
    student.id === id
      ? { ...student, ...req.body }
      : student
  );

  res.json({
    message: "Student Updated"
  });
});


// DELETE

app.delete("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  students = students.filter(
    (student) => student.id !== id
  );

  res.json({
    message: "Student Deleted"
  });
});

app.listen(5000, () => {
  console.log(
    "Server Running on Port 5000"
  );
});