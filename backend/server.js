const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

// Set FRONTEND_URL on Render to your Vercel URL. "*" allows every site.
const FRONTEND_URL = (process.env.FRONTEND_URL || "*").replace(/\/$/, "");
app.use(cors({ origin: FRONTEND_URL }));

// Kept in memory: goes back to 0 when the server restarts
let count = 0;

app.get("/", (req, res) => {
  res.json({ message: "Tech-Shaala API is running" });
});

app.get("/api/count", (req, res) => {
  res.json({ count });
});

app.post("/api/subscribe", (req, res) => {
  count += 1;
  res.json({ number: count });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
