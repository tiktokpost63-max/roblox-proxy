import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/getitems/:userId", async (req, res) => {
  const { userId } = req.params;
  const endpoints = [
    `https://catalog.roblox.com/v1/search/items/details?Category=9&CreatorTargetId=${userId}&CreatorType=User&Limit=30`,
    `https://catalog.roblox.com/v1/search/items/details?Category=11&CreatorTargetId=${userId}&CreatorType=User&Limit=30`,
    `https://catalog.roblox.com/v1/search/items/details?Category=12&CreatorTargetId=${userId}&CreatorType=User&Limit=30`
  ];

  const results = [];
  try {
    for (const url of endpoints) {
      const response = await fetch(url);
      const data = await response.json();
      results.push(...(data.data || []));
    }
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("✅ Roblox proxy is running on port 3000"));
