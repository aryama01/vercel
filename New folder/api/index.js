import express from "express";
import serverless from "serverless-http";

const app = express();

app.use(express.json());

// test route
app.get("/api", (req, res) => {
  res.json({ message: "Backend working on Vercel!" });
});

// example: create student data
app.post("/api/student", (req, res) => {
  const { name, age } = req.body;

  res.json({
    success: true,
    student: { name, age }
  });
});

// required export for Vercel
export default serverless(app);
