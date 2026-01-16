require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const Donation = require("./models/Donation");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.use("/api/auth", authRoutes);


app.get("/api/donations", async (req, res) => {
  res.json(await Donation.find());
});

app.post("/api/donations", async (req, res) => {
  const donation = await new Donation(req.body).save();
  res.json(donation);
});

app.put("/api/donations/:id", async (req, res) => {
  res.json(await Donation.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

app.delete("/api/donations/:id", async (req, res) => {
  await Donation.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on 5000"));
