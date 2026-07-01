// mock data api

// inst server objects
const jsonServer = require("json-server");
const server = jsonServer.create();
const db = jsonServer.router("./api/db.json");
const middleware = jsonServer.defaults();

// init and start
server.use(jsonServer.bodyParser);
server.use(middleware);
server.use(db);
server.listen(3000, () => {
  console.log("API running on localhost:3000");
});
