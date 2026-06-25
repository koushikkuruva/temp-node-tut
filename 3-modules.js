// Modules - Encapsulated Code (only share minimum)
// CommonJs, every file is module (by default)
const { koushik, vamsi } = require("./4-names");
const sayHi = require("./5-utils");
const data = require("./6-alternative-flavour");

require("./7-mind-grenade");

sayHi('Koushik');
sayHi(koushik);
sayHi(vamsi);
