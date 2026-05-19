import { config } from "./config/env";
import  sequelize  from "./config/database";
import app from "./app";
import { migrator } from "./db/migrator";

const PORT = process.env.PORT || 8000;

async function startServer() {
  try {
    await sequelize.authenticate();

    console.log(
      "Database connected"
    );

    // Run pending migrations programmatically on startup
    await migrator.up();
    console.log("Migrations applied successfully");

    app.listen(PORT, () => {
      console.log(
        `Server running on ${PORT}`
      );
    });
  } catch (error) {
    console.log(error);
  }
}

startServer();