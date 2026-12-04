// Seeded random helpers used to build randomized challenge variations.
(function (g) {
  var NAMES = ['Ada', 'Bo', 'Cy', 'Dee', 'Eli', 'Fay', 'Gus', 'Hana', 'Ivo', 'Jo', 'Kai', 'Lina', 'Max', 'Nia', 'Omar', 'Pia', 'Quin', 'Rosa', 'Sam', 'Tia', 'Uma', 'Vic', 'Wes', 'Xena', 'Yuri', 'Zoe'];
  var WORDS = ['python', 'garden', 'rocket', 'planet', 'silver', 'tiger', 'window', 'basket', 'coffee', 'dragon', 'lemon', 'marble', 'orange', 'pencil', 'river', 'summer', 'travel', 'violet', 'wizard', 'yellow'];
  var ITEMS = ['hat', 'bag', 'tee', 'mug', 'lamp', 'book', 'pen', 'cap', 'sock', 'belt'];
  var CITIES = ['Reno', 'Austin', 'Denver', 'Tampa', 'Boise', 'Omaha', 'Tulsa', 'Fresno', 'Dallas', 'Vegas'];
  function Rng(seed) {
    var a = (seed >>> 0) || 1;
    this.next = function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  Rng.prototype.int = function (lo, hi) { return lo + Math.floor(this.next() * (hi - lo + 1)); };
  Rng.prototype.pick = function (arr) { return arr[Math.floor(this.next() * arr.length)]; };
  Rng.prototype.float = function (lo, hi, dp) { var f = Math.pow(10, dp == null ? 2 : dp); return Math.round((lo + this.next() * (hi - lo)) * f) / f; };
  Rng.prototype.shuffle = function (arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(this.next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  Rng.prototype.sample = function (arr, n) { return this.shuffle(arr).slice(0, n); };
  Rng.prototype.name = function () { return this.pick(NAMES); };
  Rng.prototype.word = function () { return this.pick(WORDS); };
  Rng.prototype.item = function () { return this.pick(ITEMS); };
  Rng.prototype.city = function () { return this.pick(CITIES); };
  Rng.NAMES = NAMES; Rng.WORDS = WORDS; Rng.ITEMS = ITEMS; Rng.CITIES = CITIES;
  g.Rng = Rng;
})(typeof window !== 'undefined' ? window : globalThis);
