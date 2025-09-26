const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);
const dbName = "myDatabase";

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use((req, res, next) => {
  console.log("🛠️ Middleware check: headers:", req.headers["content-type"]);
  next();
});


// Connect MongoDB
async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}
connectDB();

// /spin route
app.post("/spin", async (req, res) => {
  console.log("✅ /spin request received");
  console.log("Body:", req.body);

  const { firstName, lastName, result, className } = req.body;

  if (!firstName || !lastName || !result || !className) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const db = client.db(dbName);
    const collection = db.collection("spinwheeluserdetails");


    const insertResult = await collection.insertOne({
      firstName,
      lastName,
      result,
      className,
      spinTime: new Date(),
    });

    console.log("✅ Inserted:", insertResult.insertedId);
    res.status(201).json({ success: true, id: insertResult.insertedId });
  } catch (err) {
    console.error("❌ MongoDB insert error:", err);
    res.status(500).json({ error: "Failed to save spin data" });
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
