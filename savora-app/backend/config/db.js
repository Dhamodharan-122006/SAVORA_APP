import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://postgres:dhamu@2006@localhost:5432/savora_db",
});

pool.on("connect", () => {
  console.log("🐘 PostgreSQL pool connected successfully");
});

export default pool;
