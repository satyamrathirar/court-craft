import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Railway provides MYSQL_URL (private) and MYSQL_PUBLIC_URL (public)
// Prefer private if available
const connectionUrl =
  process.env.MYSQL_URL;

if (!connectionUrl) {
  throw new Error("MYSQL_URL is not defined");
}

const db = mysql.createPool(connectionUrl);

export default db;
