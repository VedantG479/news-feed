import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

app.get("/news", async (req, res) => {
  try {
  const apiKey = process.env.API_KEY;
  const query = req.query.q || "world";

  const response = await fetch(
      `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&pageSize=10`,
      {
          headers: {
          "X-Api-Key": apiKey
          }
      }
  );

  const data = await response.json();
  res.json(data);
  } 
  catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});