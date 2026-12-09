// Quote van de dag voor de screensaver: [tekst, wie].
// Eigen quotes kun je toevoegen in dashboard.json onder "idle": { "quotes": [["tekst", "wie"], ...] }.
export const QUOTES = [
  ['Do not go gentle into that good night.', 'Dylan Thomas · Interstellar'],
  ['Why do we fall? So we can learn to pick ourselves up.', 'Alfred · Batman Begins'],
  ['Rage, rage against the dying of the light.', 'Dylan Thomas'],
  ['We used to look up at the sky and wonder at our place in the stars.', 'Cooper · Interstellar'],
  ['Love is the one thing we\'re capable of perceiving that transcends time and space.', 'Brand · Interstellar'],
  ['Mankind was born on Earth. It was never meant to die here.', 'Cooper · Interstellar'],
  ['The best way out is always through.', 'Robert Frost'],
  ['The woods are lovely, dark and deep, but I have promises to keep.', 'Robert Frost'],
  ['Hope is the thing with feathers that perches in the soul.', 'Emily Dickinson'],
  ['Not all those who wander are lost.', 'J.R.R. Tolkien'],
  ['All we have to decide is what to do with the time that is given to us.', 'Gandalf'],
  ['It does not do to dwell on dreams and forget to live.', 'Albus Dumbledore'],
  ['I am not afraid of storms, for I am learning how to sail my ship.', 'Louisa May Alcott'],
  ['The sea, once it casts its spell, holds one in its net of wonder forever.', 'Jacques Cousteau'],
  ['Just keep swimming.', 'Dory · Finding Nemo'],
  ['Life is like riding a bicycle. To keep your balance you must keep moving.', 'Albert Einstein'],
  ['Imagination is more important than knowledge.', 'Albert Einstein'],
  ['Nothing in life is to be feared, it is only to be understood.', 'Marie Curie'],
  ['Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.', 'Samuel Beckett'],
  ['Life can only be understood backwards; but it must be lived forwards.', 'Søren Kierkegaard'],
  ['He who has a why to live can bear almost any how.', 'Friedrich Nietzsche'],
  ['We are all in the gutter, but some of us are looking at the stars.', 'Oscar Wilde'],
  ['Darkness cannot drive out darkness; only light can do that.', 'Martin Luther King Jr.'],
  ['I am the master of my fate, I am the captain of my soul.', 'William Ernest Henley'],
  ['Tell me, what is it you plan to do with your one wild and precious life?', 'Mary Oliver'],
  ['You must do the thing you think you cannot do.', 'Eleanor Roosevelt'],
  ['The only thing we have to fear is fear itself.', 'Franklin D. Roosevelt'],
  ['Courage is grace under pressure.', 'Ernest Hemingway'],
  ['The world breaks everyone, and afterward many are strong at the broken places.', 'Ernest Hemingway'],
  ['This above all: to thine own self be true.', 'William Shakespeare'],
  ['We know what we are, but know not what we may be.', 'William Shakespeare'],
  ['What we do in life echoes in eternity.', 'Maximus · Gladiator'],
  ['Do or do not. There is no try.', 'Yoda'],
  ['To infinity and beyond!', 'Buzz Lightyear'],
  ['Stay hungry. Stay foolish.', 'Steve Jobs'],
  ['Less is more.', 'Ludwig Mies van der Rohe'],
  ['The journey of a thousand miles begins with one step.', 'Lao Tzu'],
  ['The best time to plant a tree was twenty years ago. The second best time is now.', 'Chinees spreekwoord'],
  ['Fortune favours the bold.', 'Vergilius'],
  ['Carpe diem.', 'Horatius'],
  ['Dum spiro, spero. — Zolang ik adem, hoop ik.', 'Cicero'],
  ['Elk nadeel heb z\'n voordeel.', 'Johan Cruijff'],
  ['Je gaat het pas zien als je het doorhebt.', 'Johan Cruijff'],
  ['Wie niet waagt, wie niet wint.', 'Nederlands spreekwoord'],
  ['Waar een wil is, is een weg.', 'Nederlands spreekwoord'],
  ['Doe maar gewoon, dan doe je al gek genoeg.', 'Nederlands spreekwoord'],
  ['Na regen komt zonneschijn.', 'Nederlands spreekwoord'],
  ['Een mens lijdt dikwijls het meest door het lijden dat hij vreest.', 'Nicolaas Beets'],
];

// Elke dag een andere, in een vaste maar door elkaar gehusselde volgorde.
export function quoteOfDay(list, d = new Date()) {
  if (!list.length) return null;
  const day = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  let step = 37; while (gcd(step, list.length) !== 1) step++;
  return list[(day * step) % list.length];
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
