/** Textual markov chain generator */

class MarkovMachine {

  /** build markov machine; read in text.*/
  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter(c => c !== "");
    this.makeChains();
  }

  /** set markov chains */
  makeChains() {
  this.chains = new Map();

  for (let i = 0; i < this.words.length; i++) {
    const word = this.words[i];
    const nextWord = (i === this.words.length - 1)
      ? null
      : this.words[i + 1];

    if (!this.chains.has(word)) {
      this.chains.set(word, []);
    }

    this.chains.get(word).push(nextWord);
  }
}


  /** return random text from chains */
  makeText(numWords = 100) {
  if (this.words.length === 0) return "";

  const words = Array.from(this.chains.keys());
  const output = [];

  let word = words[Math.floor(Math.random() * words.length)];

  while (word !== null && output.length < numWords) {
    output.push(word);

    const nextWords = this.chains.get(word);
    word = nextWords[Math.floor(Math.random() * nextWords.length)];
  }

  return output.join(" ");
  }
}

module.exports = { MarkovMachine };

