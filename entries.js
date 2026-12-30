/* TO ADD A TITLE: copy any line, paste it, change the text.

   type     "book", "film" or "tv"
   title    the title
   by       author, director, or creator for a series
   where    "Netflix", "Prime Video", "Cinema"... (films and TV)
   date     the year you finished it, like "2026"
            Leave it out if you're still reading or watching.

   For something you plan to read or watch, leave out the date
   and add  status: "next"
*/

window.ENTRIES = [
  // Reading now
  { type: "book", title: `AI Engineering: Building Applications with Foundation Models`, by: `Chip Huyen` },

  // 2026: books
  { type: "book", title: `Inclusive Design for a Digital World`, by: `Regine Gilbert`, date: "2026" },
  { type: "book", title: `The Lean Startup`, by: `Eric Ries`, date: "2026" },
  { type: "book", title: `The Art of Doing Science and Engineering`, by: `Richard Hamming`, date: "2026" },
  { type: "book", title: `The Silent Patient`, by: `Alex Michaelides`, date: "2026" },
  { type: "book", title: `Outliers`, by: `Malcolm Gladwell`, date: "2026" },
  { type: "book", title: `Riding the Storm: The Untold Story of Africa's Response to the COVID-19 Pandemic`, by: `Toni Kan`, date: "2026" },
  { type: "book", title: `This Is Freedom`, by: `Karis Amehwealth`, date: "2026" },
  { type: "book", title: `Winter Stories`, by: `Enid Blyton`, date: "2026" },
  { type: "book", title: `Living with Eternity in View`, by: `Gbile Akanni`, date: "2026" },
  { type: "book", title: `Assuage`, by: `Zainab O. Bankole`, date: "2026" },
  { type: "book", title: `Born in Shame`, by: `Nora Roberts`, date: "2026" },
  { type: "book", title: `Lifeguard`, by: `James Patterson and Andrew Gross`, date: "2026" },
  { type: "book", title: `The Fail-Safe Startup`, by: `Tom Eisenmann`, date: "2026" },
  { type: "book", title: `Bone River`, by: `Megan Chance`, date: "2026" },
  { type: "book", title: `The Most Important Person on Earth`, by: `Myles Munroe`, date: "2026" },
  { type: "book", title: `When God Doesn't Make Sense`, by: `James Dobson`, date: "2026" },

  // 2026: films and TV
  { type: "film", title: `The Rip`, by: `Joe Carnahan`, date: "2026", where: "Netflix" },
  { type: "film", title: `War Machine`, by: `Patrick Hughes`, date: "2026", where: "Netflix" },
  { type: "film", title: `The Wrecking Crew`, by: `Ángel Manuel Soto`, date: "2026", where: "Prime Video" },
  { type: "film", title: `Project Hail Mary`, by: `Phil Lord and Christopher Miller`, date: "2026", where: "Cinema" },
  { type: "tv", title: `Carrie`, by: `Mike Flanagan`, date: "2026", where: "Prime Video" },
  { type: "film", title: `Agbara Nla: The Return`, by: `Damilola Mike-Bamiloye and Joshua Mike-Bamiloye`, date: "2026", where: "Cinema" },
  { type: "tv", title: `MobLand`, by: `Ronan Bennett`, date: "2026", where: "Paramount+" },
  { type: "tv", title: `Lioness`, by: `Taylor Sheridan`, date: "2026", where: "Paramount+" },
  { type: "tv", title: `The Hunting Wives`, by: `Rebecca Cutter`, date: "2026", where: "Netflix" },
  { type: "tv", title: `I Will Find You`, by: `Robert Hull and Harlan Coben`, date: "2026", where: "Netflix" },
  { type: "film", title: `Little Brother`, by: `Matt Spicer`, date: "2026", where: "Netflix" },
  { type: "film", title: `Trap`, by: `M. Night Shyamalan`, date: "2026", where: "Cinema" },
  { type: "tv", title: `Legends`, by: `Neil Forsyth`, date: "2026", where: "Netflix" },
  { type: "tv", title: `The Lincoln Lawyer`, by: `David E. Kelley`, date: "2026", where: "Netflix" },
  { type: "tv", title: `Trinity`, by: `Jed Mercurio`, date: "2026", where: "Netflix" },
  { type: "tv", title: `Collect & Praise`, by: `Druski`, date: "2026", where: "Netflix" },
  { type: "tv", title: `The One About Matthew Perry`, by: `Mary Robertson`, date: "2026", where: "Netflix" },
  { type: "tv", title: `Matlock`, by: `Jennie Snyder Urman`, date: "2026", where: "CBS" },
  { type: "tv", title: `The Diplomat`, by: `Debora Cahn`, date: "2026", where: "Netflix" },
  { type: "film", title: `Animals`, by: `Ben Affleck`, date: "2026", where: "Netflix" },
  { type: "tv", title: `The Gentlemen`, by: `Guy Ritchie`, date: "2026", where: "Netflix" },
  { type: "tv", title: `Death of the Pastor's Wife`, by: `Julia Willoughby Nason and Michael Gasparro`, date: "2026", where: "Netflix" },
  { type: "tv", title: `The Boy Who Stole Billions?`, by: `Nanette Burstein`, date: "2026", where: "Prime Video" },
  { type: "tv", title: `The Greatest`, by: `Ben Watkins`, date: "2026", where: "Prime Video" },
  { type: "tv", title: `The Girlfriend`, date: "2026", where: "Prime Video" },
  { type: "tv", title: `Reacher`, by: `Nick Santora`, date: "2026", where: "Prime Video" },
  { type: "tv", title: `Steal`, by: `Sotiris Nikias`, date: "2026", where: "Prime Video" },
  { type: "film", title: `Crime 101`, by: `Bart Layton`, date: "2026", where: "Cinema" },
  { type: "film", title: `The Odyssey`, by: `Christopher Nolan`, date: "2026", where: "Cinema" },
  { type: "film", title: `Michael`, by: `Antoine Fuqua`, date: "2026", where: "Cinema" },
  { type: "film", title: `Spider-Man: Brand New Day`, by: `Destin Daniel Cretton`, date: "2026", where: "Cinema" },
  { type: "film", title: `The Devil Wears Prada`, by: `David Frankel`, date: "2026", where: "Cinema" },
  { type: "tv", title: `Run Away`, by: `Harlan Coben`, date: "2026", where: "Netflix" },
  { type: "film", title: `Enola Holmes 3`, by: `Philip Barantini`, date: "2026", where: "Netflix" },
  { type: "film", title: `Office Romance`, by: `Ol Parker`, date: "2026", where: "Netflix" },

  // 2025: books
  { type: "book", title: `The Mafia Manager: A Guide to the Corporate Machiavelli`, by: `V`, date: "2025" },
  { type: "book", title: `Dream Count`, by: `Chimamanda Ngozi Adichie`, date: "2025" },
  { type: "book", title: `Rediscovering the Kingdom`, by: `Myles Munroe`, date: "2025" },
  { type: "book", title: `The Spirit Within and the Spirit Upon`, by: `Kenneth E. Hagin`, date: "2025" },
  { type: "book", title: `The Blossom Sisters`, by: `Fern Michaels`, date: "2025" },
  { type: "book", title: `Scientific Freedom: The Elixir of Civilization`, by: `Donald W. Braben`, date: "2025" },
  { type: "book", title: `Shoe Dog`, by: `Phil Knight`, date: "2025" },
  { type: "book", title: `Do Epic Shit`, by: `Ankur Warikoo`, date: "2025" },
  { type: "book", title: `The Four`, by: `Scott Galloway`, date: "2025" },
  { type: "book", title: `My Command`, by: `Olusegun Obasanjo`, date: "2025" },

  // 2025: films and TV
  { type: "film", title: `The Herd`, by: `Daniel Etim Effiong`, date: "2025", where: "Cinema" },
  { type: "film", title: `The Woman in Cabin 10`, by: `Simon Stone`, date: "2025", where: "Netflix" },
  { type: "tv", title: `Matlock`, by: `Jennie Snyder Urman`, date: "2025", where: "CBS" },
  { type: "tv", title: `The Diplomat`, by: `Debora Cahn`, date: "2025", where: "Netflix" },
  { type: "film", title: `Play Dirty`, by: `Shane Black`, date: "2025", where: "Prime Video" },
  { type: "film", title: `The Pickup`, by: `Tim Story`, date: "2025", where: "Prime Video" },
  { type: "film", title: `Heads of State`, by: `Ilya Naishuller`, date: "2025", where: "Prime Video" },
  { type: "film", title: `Air`, by: `Ben Affleck`, date: "2025", where: "Cinema" },
  { type: "tv", title: `The Mentalist`, by: `Bruno Heller`, date: "2025", where: "CBS" },
  { type: "film", title: `G20`, by: `Patricia Riggen`, date: "2025", where: "Prime Video" },
  { type: "tv", title: `Reacher`, by: `Nick Santora`, date: "2025", where: "Prime Video" },
  { type: "film", title: `Ricky Stanicky`, by: `Peter Farrelly`, date: "2025", where: "Prime Video" },
  { type: "film", title: `Avatar: Fire and Ash`, by: `James Cameron`, date: "2025", where: "Cinema" },
  { type: "film", title: `Jurassic World Rebirth`, by: `Gareth Edwards`, date: "2025", where: "Cinema" },
  { type: "film", title: `Spider-Man`, date: "2025", where: "Cinema" },
  { type: "film", title: `Sinners`, by: `Ryan Coogler`, date: "2025", where: "Cinema" },
  { type: "tv", title: `Caught`, by: `Harlan Coben`, date: "2025", where: "Netflix" },
  { type: "tv", title: `Missing You`, by: `Harlan Coben`, date: "2025", where: "Netflix" },
  { type: "tv", title: `Just One Look`, by: `Harlan Coben`, date: "2025", where: "Netflix" },
];
