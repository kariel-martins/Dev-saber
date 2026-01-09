import { Pool } from "pg";
import { env } from "../config/env"
import { drizzle } from "drizzle-orm/node-postgres";

const { url_database } = env()
const pool = new Pool({
    connectionString: url_database
})

export const db = drizzle(pool)