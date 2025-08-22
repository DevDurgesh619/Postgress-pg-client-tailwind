import pool from "./db.js";

async function main() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name TEXT,
      email TEXT UNIQUE
    )
  `);

  await pool.query(
    "INSERT INTO users(name, email) VALUES($1, $2)",
    ["Durgesh", "dp@gmail.com"]
  );

  const res = await pool.query("SELECT * FROM users");
  console.log(res.rows);

  await pool.end();
}

main();
