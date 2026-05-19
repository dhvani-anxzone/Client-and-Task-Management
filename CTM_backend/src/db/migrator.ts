import { Umzug, SequelizeStorage } from 'umzug';
import sequelize from '../config/database';
import path from 'path';

export const migrator = new Umzug({
  migrations: {
    glob: ['migrations/*.ts', { cwd: __dirname }],
    resolve: ({ name, path: filePath, context }) => {
      const migration = require(filePath!);
      return {
        name,
        up: async () => migration.up({ context }),
        down: async () => migration.down({ context }),
      };
    },
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize, tableName: 'sequelize_meta' }),
  logger: console,
});

// Run as CLI if executed directly
if (require.main === module) {
  migrator.runAsCLI();
}
