require("dotenv").config();
const { neon } = require("@neondatabase/serverless");

const sql = neon(process.env.DATABASE_URL);

Promise.all([
  sql.query('select id, slug, published from "Service" order by id'),
  sql.query("select count(*)::int as total from \"AdminSession\" where \"id\" like 'smoke%'"),
])
  .then(([services, sessions]) => {
    console.log(JSON.stringify({ services, smokeSessions: sessions }, null, 2));
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
