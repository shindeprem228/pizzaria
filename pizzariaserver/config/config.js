const mongoose = require("mongoose");

async function conn() {
  const isConnected = await mongoose.connect(
    "mongodb://127.0.0.1:27017/PIZZARIADB"
  );
  if (isConnected) console.log("Mongodb Connected Successfully");
  else console.log("Mongodb Connection Failed");
}

module.exports = conn;
