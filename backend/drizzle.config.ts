import { defineConfig } from "drizzle-kit"
import { env } from "./src/config/env"

const { url_database } = env()
export default defineConfig({
    dialect: 'postgresql',
    schema: './src/database/schemas.ts',
    out: './drizzle',
    dbCredentials: {
        url: url_database,
        ssl: true
    }
})
