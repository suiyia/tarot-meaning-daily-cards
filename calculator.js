'use strict';

const DAY = 86400000;
// Round-trip the label to catch dates that JavaScript would roll forward.
function utc(label) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(label)) throw Error('Use a YYYY-MM-DD date.');
  const time = Date.parse(label + 'T00:00:00Z');
  if (!Number.isFinite(time) || iso(time) !== label)
    throw Error('Enter a valid calendar date.');
  return time;
}
// Keep the output in the four-digit year range.
function iso(time) {
  const value = new Date(time).toISOString();
  if (value.startsWith('+'))
    throw Error('Date range extends beyond year 9999.');
  return value.slice(0, 10);
}

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Build a seven-day tarot study plan from a fixed 78-card rotation, without storing a personal reading.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  const start = utc(input);
  const majors =
    'The Fool|The Magician|The High Priestess|The Empress|The Emperor|The Hierophant|The Lovers|The Chariot|Strength|The Hermit|Wheel of Fortune|Justice|The Hanged Man|Death|Temperance|The Devil|The Tower|The Star|The Moon|The Sun|Judgement|The World'.split(
      '|',
    );
  const ranks =
    'Ace Two Three Four Five Six Seven Eight Nine Ten Page Knight Queen King'.split(
      ' ',
    );
  const deck = majors.concat(
    ['Wands', 'Cups', 'Swords', 'Pentacles'].flatMap((suit) =>
      ranks.map((rank) => rank + ' of ' + suit),
    ),
  );
  const rows = Array.from({ length: 7 }, (_, i) => {
    const t = start + i * DAY;
    const index = (((t / DAY) % deck.length) + deck.length) % deck.length;
    return [iso(t), String(index + 1), deck[index]];
  });
  return result(
    rows[0][2],
    'First card · one week of study',
    ['Date', 'No.', 'Card'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;
