import mongoose from "mongoose";
import colors from "colors";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const ConnectDB = async () => {
  if (!process.env.Mongo_URL) {
    throw new Error("Mongo_URL is not set");
  }

  const con = await mongoose.connect(process.env.Mongo_URL);
  console.log(`connected to mongoDB ${con.connection.host}`.bgGreen);
  return con;
};

export default ConnectDB;
