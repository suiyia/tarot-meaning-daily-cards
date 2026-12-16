# Tarot Meaning · Daily card calendar

A standalone companion to [Tarot Meaning](https://tarotmeaning.net/).

Build a seven-day tarot study plan from a fixed 78-card rotation, without storing a personal reading.

![Daily card calendar cycling through three built-in examples](demo.gif)

### Run it locally

Download the repository, extract the files and open [index.html](index.html) in a browser. Edit the input, cycle through the examples or download your calculation as JSON. There is no install step or network request. The website link opens separately.

### Worked example

The cycle starts with The Fool on January 1, 1970. It runs through the Major Arcana, then Wands, Cups, Swords and Pentacles. Each suit goes from Ace through King. The same date always produces the same card. This is a study schedule, not a random draw.

| Input | Example |
| --- | --- |
| First study date in UTC, YYYY-MM-DD | `2026-12-25` |

### Use the calculation in JavaScript

[calculator.js](calculator.js) is a standalone function. It returns a summary value, a caption, column labels and table rows. Invalid input throws an error.

```js
const calculate = require('./calculator.js');
const result = calculate('2026-12-25');
console.log(result.value);
console.table(result.rows);
```

Run `node --test test.js` with Node.js 22 to check the examples and edge cases.
