// Quote van de dag voor de screensaver: [tekst, wie].
// Eigen quotes kun je toevoegen in dashboard.json onder "idle": { "quotes": [["tekst", "wie"], ...] }.
export const QUOTES = [
  // Christopher Nolan
  ['Do not go gentle into that good night.', 'Dylan Thomas · Interstellar'],
  ['Rage, rage against the dying of the light.', 'Dylan Thomas · Interstellar'],
  ['We used to look up at the sky and wonder at our place in the stars.', 'Cooper · Interstellar'],
  ['Mankind was born on Earth. It was never meant to die here.', 'Cooper · Interstellar'],
  ['We\'ve always defined ourselves by the ability to overcome the impossible.', 'Cooper · Interstellar'],
  ['Love is the one thing we\'re capable of perceiving that transcends time and space.', 'Brand · Interstellar'],
  ['You mustn\'t be afraid to dream a little bigger, darling.', 'Eames · Inception'],
  ['Dreams feel real while we\'re in them.', 'Cobb · Inception'],
  ['Why do we fall? So we can learn to pick ourselves up.', 'Alfred · Batman Begins'],
  ['It\'s not who I am underneath, but what I do that defines me.', 'Batman Begins'],
  ['The night is darkest just before the dawn.', 'Harvey Dent · The Dark Knight'],
  ['All we did is survive. — That\'s enough.', 'Dunkirk'],
  // Denis Villeneuve
  ['Despite knowing the journey and where it leads, I embrace it, and I welcome every moment of it.', 'Louise Banks · Arrival'],
  ['If you could see your whole life from start to finish, would you change things?', 'Louise Banks · Arrival'],
  ['I must not fear. Fear is the mind-killer.', 'Paul Atreides · Dune'],
  ['The mystery of life isn\'t a problem to solve, but a reality to experience.', 'Dune'],
  ['Dreams make good stories, but everything important happens when we\'re awake.', 'Dune'],
  ['A great man doesn\'t seek to lead. He\'s called to it.', 'Duke Leto · Dune'],
  ['My road leads into the desert.', 'Paul Atreides · Dune'],
  // muziek van Hans Zimmer
  ['What we do in life echoes in eternity.', 'Maximus · Gladiator'],
  ['Bring me that horizon.', 'Jack Sparrow · Pirates of the Caribbean'],
  ['What a ship is... what the Black Pearl really is... is freedom.', 'Jack Sparrow · Pirates of the Caribbean'],
  ['Not all treasure is silver and gold, mate.', 'Jack Sparrow · Pirates of the Caribbean'],
  ['The problem is not the problem. The problem is your attitude about the problem.', 'Jack Sparrow · Pirates of the Caribbean'],
  ['Remember who you are.', 'Mufasa · The Lion King'],
  ['Everything the light touches is our kingdom.', 'Mufasa · The Lion King'],
  ['The past can hurt. But you can either run from it, or learn from it.', 'Rafiki · The Lion King'],
  ['Yesterday is history, tomorrow is a mystery, but today is a gift.', 'Oogway · Kung Fu Panda'],
  ['It\'s not the plane, it\'s the pilot.', 'Maverick · Top Gun: Maverick'],
  // zee
  ['I must go down to the seas again, to the lonely sea and the sky.', 'John Masefield'],
  ['The sea, once it casts its spell, holds one in its net of wonder forever.', 'Jacques Cousteau'],
  ['The cure for anything is salt water: sweat, tears or the sea.', 'Isak Dinesen'],
  ['A ship in harbor is safe, but that is not what ships are built for.', 'John A. Shedd'],
  ['I am not afraid of storms, for I am learning how to sail my ship.', 'Louisa May Alcott'],
  ['Man cannot discover new oceans unless he has the courage to lose sight of the shore.', 'André Gide'],
  ['The voice of the sea speaks to the soul.', 'Kate Chopin'],
  ['The sea is everything.', 'Jules Verne'],
  // reizen
  ['To travel is to live.', 'Hans Christian Andersen'],
  ['Travel is fatal to prejudice, bigotry, and narrow-mindedness.', 'Mark Twain'],
  ['One\'s destination is never a place, but a new way of seeing things.', 'Henry Miller'],
  ['The journey of a thousand miles begins with one step.', 'Lao Tzu'],
  // vrijheid
  ['I am no bird; and no net ensnares me.', 'Charlotte Brontë'],
  ['Life is either a daring adventure, or nothing.', 'Helen Keller'],
  ['Freedom lies in being bold.', 'Robert Frost'],
  // natuur
  ['The mountains are calling and I must go.', 'John Muir'],
  ['In every walk with nature one receives far more than he seeks.', 'John Muir'],
  ['I went to the woods because I wished to live deliberately.', 'Henry David Thoreau'],
  ['In wildness is the preservation of the world.', 'Henry David Thoreau'],
  ['The woods are lovely, dark and deep, but I have promises to keep.', 'Robert Frost'],
  ['Tell me, what is it you plan to do with your one wild and precious life?', 'Mary Oliver'],
];

// Elke dag een andere, in een vaste maar door elkaar gehusselde volgorde.
export function quoteOfDay(list, d = new Date()) {
  if (!list.length) return null;
  const day = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  let step = 37; while (gcd(step, list.length) !== 1) step++;
  return list[(day * step) % list.length];
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
