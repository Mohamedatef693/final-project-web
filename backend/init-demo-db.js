// Initialize a fresh hosted database with the project's sample data.
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const connectionConfig = require('./db-config');

async function initializeDemoDatabase() {
  if (process.env.PUBLIC_DEMO_MODE !== 'true') return;

  const connection = await mysql.createConnection({
    ...connectionConfig,
    multipleStatements: true
  });

  try {
    const [rows] = await connection.query('SHOW TABLES');
    const existingTables = new Set(rows.map(row => Object.values(row)[0]));
    const requiredTables = [
      'categories', 'recipes', 'ingredients',
      'recipe_ingredients', 'reviews', 'messages'
    ];

    if (requiredTables.every(table => existingTables.has(table))) {
      console.log('Public demo database already initialized.');
      return;
    }
    if (existingTables.size > 0) {
      throw new Error('Public demo database is not empty and is missing required tables.');
    }

    // Railway builds from /backend, so keep the hosted schema inside that build root.
    const schemaPath = path.join(__dirname, 'database', 'schema-hosted.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await connection.query(schema);
    console.log('Public demo database initialized with sample data.');
  } finally {
    await connection.end();
  }
}

initializeDemoDatabase().catch(error => {
  console.error('Could not initialize public demo database:', error.message);
  process.exitCode = 1;
});
