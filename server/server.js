const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI is not set");
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`)))
  .catch((err) => {
    console.error("Cannot connect to MongoDB:", err.message);
    process.exit(1);
  });
