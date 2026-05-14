import { config } from "./config/env";
import  sequelize  from "./config/database";
import app from "./app";

const PORT = process.env.PORT || 8000;

async function startServer() {
  try {
    await sequelize.authenticate();

    console.log(
      "Database connected"
    );

    await sequelize.sync();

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