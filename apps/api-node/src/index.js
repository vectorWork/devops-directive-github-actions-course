const { getDateTimeAndRequests, insertRequest } = require("./db");

const express = require("express");
const morgan = require("morgan");

const app = express();
const port = process.env.PORT || 3000;

// setup the logger
app.use(morgan("tiny"));

app.get("/", async (req, res) => {
  await insertRequest();
  const response = await getDateTimeAndRequests();
  console.log = response;
  response.api = "node";
  res.send(response);
});

app.get("/ping", async (_, res) => {
  res.send("pong");
});

const server = app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

process.on("SIGTERM", () => {
  console.debug("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.debug("HTTP server closed");
  });
});
// git status && git add . && git commit -am "este se debe de cancelar cuando ejecute el segundo" && git push
// git add . && git commit -am "SOy el segundo commit cancela al primero y quedo yo" && git push
// ssadadasdasdasdasdadad
// ssadadasda// ssadadasda// ssadadasda// ssadadasda// ssadadasda// ssadadasda// ssadadasda// ssadadasda// ssadadasda
// ssadadasda
// ssadadasda
// ssadadasda
// ssadadasda

// ssadadasda
// ssadadasda
// ssadadasda

// ssadadasda

// ssadadasda
// ssadadasda
"// test 1"  
"// test 2"  
// test 1  
// test 2  
// run 1  
// run 2  
