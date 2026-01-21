/** Command-line tool to generate Markov text. */

const fs = require("fs");
const axios = require("axios");
const process = require("process");
const markov = require("./markov");

/** Make Markov machine from text and generate text from it. */
function generateText(text) {
  let mm = new markov.MarkovMachine(text);
  console.log(mm.makeText());
}

/** read file and generate text from it. */
function makeText(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Cannot read file: ${path}: ${err.message}`);
      process.exit(1);
    }
    generateText(data);
  });
}

/** read URL and make text from it. */
async function makeURLText(url) {
  try {
    const resp = await axios.get(url);
    generateText(resp.data);
  } catch (err) {
    console.error(`Cannot read URL: ${url}: ${err.message}`);
    process.exit(1);
  }
}

/** interpret cmdline to decide what to do. */
let [method, path] = process.argv.slice(2);

if (!method || !path) {
  console.error("Usage: node makeText.js file <path> OR node makeText.js url <url>");
  process.exit(1);
}

if (method === "file") {
  makeText(path);
} else if (method === "url") {
  makeURLText(path);
} else {
  console.error(`Unknown method: ${method}`);
  process.exit(1);
}

