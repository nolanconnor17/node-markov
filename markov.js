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
    // TODO
  }

  /** return random text from chains */
  makeText(numWords = 100) {
    // TODO
  }
}

module.exports = { MarkovMachine };

