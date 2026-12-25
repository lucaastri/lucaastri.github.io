const STATS_INIZIALI = { hp: 3, bonta: 3, felicita: 3, energia: 3 };

const NOMI_STATS = { hp: "HP", bonta: "Kindness", felicita: "Happiness", energia: "Energy" };

// bassa 0-1 media 2-3 alta 4-5
const FRASI_STATS = {
  hp:       ["Almost dead!",       "Healthy, but not too much.",       "FULL of LIFE!"],
  bonta:    ["EVIL Zuzia",    "Average Zuzia (very kind)",   "Buddha reincarnation"],
  felicita: ["Math-like depression", "Relaxed.", "JOLLY and HAPPY as FUCK"],
  energia:  ["Dying.",  "Moderately tired.", "Actually not tired? Wow."]
};

const INTRO = {
  titolo: "Introduzione",
  canzone: "",
  testo: `<i>This is certainly a very twisted and rather unique gift, isn’t it? 
            Jokes aside, I hope this pretty little gift is to your liking. This is a simple bookgame: traditional bookgames hold stats, choices and forwards that make you jump from page to page. I decided to opt for a simpler, handmade little celebration of our friendship: you’ll have an initial introduction page with a story, and then four options that will lead you to a certain Route of your choice. Every route has four unique scenes, so make sure to play them all! 
            All your choices will have consequences on your stats (Health, Kindness, Happiness and Energy), but this will only change a sentence in the end. Play and see for yourself. 
            Spotify Link for music: https://open.spotify.com/playlist/6HuyHcppajOKf9j7xwL7Dn?si=4272de5986334f86 </i>

            The night of the 25th of December, after a long day cuddling Pipi and studying Chemistry, you are in your own bedroom. Night has fallen, the darkness has enshrouded your house, a warm ball of fur is purring on your legs.
            The night is long, and many things await you:
`,
  scelte: [
    { testo: "Study Chemistry", route: "A" },
    { testo: "Play Adopt Me", route: "B" },
    { testo: "Do Makeup", route: "C" },
    { testo: "Rewatch Dead Poets Society", route: "D" }
  ]
};

const ROUTE = {

  // ==================== ROUTE A ====================
  A: {
    scene: [
      {
        titolo: "Chemistry",
        canzone: "1d20: Prelude - The 1999",
        testo: `You hop off your bed, grab your studying materials and decide to study your favourite (love-hate) relationship: chemistry. 
            The information flows into your mind like a river, as you gain knowledge on the big puzzle that is the Universe. This new topic soothes your muscles, it relaxes your mind, a perfect spot for your brain and body to calm down. 
            Your pen dances on your notebook, writing, so that your brain can remember what you just wrote. You picture your future self, and understand that Chemistry is not only necessary but also a necessary and quite enjoyable part of the process.
            But you can’t neglect your duties: the little ball of fur has hopped off the bed and is demanding attention.
        `,
        scelte: [
          { testo: "Cuddle Pipi and stop studying (Happiness + 1, Energy - 1)", effetti: { felicita: 1, energia: -1 } },
          { testo: "Pet Pipi lightly and get back to studying (Kindness - 1, Energy + 1)", effetti: { bonta: -1, energia: 1} }
        ]
      },
      {
        titolo: "Pipi",
        canzone: "Cry When It's Over - Lupus Nocte",
        testo: `Pipi has been at your side for as long as you can remember: biting, cuddling, scratching, licking, hissing and meowing. Whatever she does, regardless of how many times she physically damaged you, is just too cute. Cuteness truly is a way to be forgiven, isn’t it?
            There are few things you love as much as Pipi, even with a silly name like hers, a side-eye to be remembered for the ages, she’s your anchor. Cheer her, just like a certain friend of yours cheers his black-and-white kitty. Time will be of the essence, regardless, you admire your cat.
            She eyes back at you with a certain degree of confusion that gets overridden by love.
            But then, a thought strikes your head. Tomorrow, you have duties to attend to in Płock.
        `,
        scelte: [
          { testo: "Complain: Płock sucks. You go to sleep early. (Happiness - 1, Energy + 1, Health + 1)", effetti: { felicita: -1, energia: 1, hp: 1 } },
          { testo: "Be happy: Płock is good after all. You remain with Pipi a bit more. (Happiness + 1, Energy - 1, Health - 1)", effetti: { felicita: 1, energia: -1, hp: -1 } }
        ]
      },
      {
        titolo: "Płock",
        canzone: "Changing Seasons -Reload- - Azumi Takahashi",
        testo: `The following morning, a free day, you go to Płock. It’s the 26th of December, so it’s safe to say the world returned to its usual after the last two days of festivity. There’s cold air traversing through your nostrils, a little icy edge on your fingertips and some people are walking around and enjoying the Saturday.
            You were tasked to receive a gift from a friend, in a particular Inpost <i>(it doesn’t exist IRL, this is a story.)</i> locker. Yet, when you reached the Inpost locker, you paused.
            This was a pretty unordinary occurrence, and it made you reflect. Was this the start of something? Is this the end of something you knew in a way, or a start for something new? 
            Then, you get a text from your best friend, inviting you to hang out next Monday.
        `,
        scelte: [
          { testo: "Accept and buy a gift for her on your way back (Kindness + 2, Energy - 1)", effetti: { bonta: 2, energia: -1 } },
          { testo: "Accept and bake her something (Happiness + 2, Energy - 1)", effetti: { felicita: 2, energia: -1 } }
        ]
      },
      {
        titolo: "Best friend & Hands",
        canzone: "La Vita Com'è - Max Gazzè",
        testo: `[4] Best Friend
            You and your best friend are having a good time. You two are sitting on a bench, chatting and talking about whatever mindless topic you decided to opt for. 
            You are laughing and being slightly inappropriate with her, as a guy walks in front of you: your eyes lock onto his hands like a sniper’s aim: long fingers but not pointy, slightly chubby bone of the fingers, bone under his thumb pointy and slightly visible veins, with a dry palm and hints of callouses.
            The world spins, that’s a perfect pair of hands. Your best friend notices it and is conflicted whether she should have you snap out of it or not.
        `,
        scelte: [
          { testo: "Keep staring. (Happiness + 2, Kindness - 1, Energy - 1)", effetti: { felicita: 2, bonta: -1, energia: -1 } },
          { testo: "Snap out of it (Happiness - 2, Kindness + 2, Energy + 1)", effetti: { felicita: -2, bonta: 2, energia: 1 } }
        ]
      }
    ],
    finale: {
      titolo: "University in Kraków",
      canzone: "",
      testo: `After studying Chemistry, you end up in Kraków, with Pipi. You left behind Płock for good, and your best friend went to study abroad. It doesn’t matter what kind of major you’re in, whether it be anatomy, chemistry, whatever works.
        The city is fresh, lively, and you’re enjoying the university life away from your old world that you left behind, even if you brought Pipi with you. 
        Who knows what lurks in Kraków…
        <h2>[GOOD ENDING]</h2>
    `
    }
  },

  // ==================== ROUTE B ====================
  B: {
    scene: [
      {
        titolo: "Adopt Me",
        canzone: "Camouflage - Milky Chance",
        testo: `You decided to lie in bed with your tablet and play Roblox. Despite what the dumb italian says, it’s a game worthy of dignity, sometimes. It was time for the usual tasks to level up a group of four new pets you recently acquired, of course, to make a hefty profit. An hour of grinding brought your pets to collapse into a shiny, beautiful, <i>Neon</i> pet, which wasn’t worth that much by itself, but it felt good regardless.
            That is, until someone strikes a deal: they are completely losing the trade, but it just so happens they were losing IQ as well.
        `,
        scelte: [
          { testo: "Take the deal (Happiness + 1, Kindness - 2)", effetti: { felicita: 1, bonta: -2 } },
          { testo: "Refuse the deal (Happiness - 1, Kindness + 1)", effetti: { felicita: -1, bonta: 1 } }
        ]
      },
      {
        titolo: "Ballet Shoes",
        canzone: "Waltz Op. 19 in A minor - Frédéric Chopin",
        testo: `After the deal, you reminded yourself that your shoes, which you used just a few days ago, were getting not only dirty but worn too. You paused the game, sat up and reached for your shoes. You grabbed a piece of tissue and cleaned them, then even stitched back a little piece of fabric that was coming off. 
            Maintaining your shoes made you feel happy, as you really care about them. You have a feeling you’re gonna wear them soon…
        `,
        scelte: [
          { testo: "Stare at the shoes a bit more (Happiness + 1, Energy - 1)", effetti: { felicita: 1, energia: -1 } },
          { testo: "Put them back and sleep (Happiness - 1, Energy + 1)", effetti: { felicita: -1, energia: 1 } }
        ]
      },
      {
        titolo: "Lezioni di Italiano",
        canzone: "Un Fiore per Coltello - L'Officina della Camomilla",
        testo: `È la mattina dopo. Sei andata a dormire ed hai ricevuto una chiamata a sorpresa: la tua lezione di italiano è stata spostata ad oggi! Non che tu fossi in ritardo, tuttavia volevi lo stesso andarci.
            Ti sei vestita, truccata, hai accarezzato Pipi (per più tempo del necessario) e ti sei messa le scarpe da balletto che ti piacciono, felice di averle sistemate la sera prima.
            Quando arrivi alla lezione di italiano, capisci bene o male tutte le frasi, anche se fai qualche errore negli esercizi, ragionevolmente. Sei soddisfatta, e decidi di premiarti passando per il centro commerciale.
        `,
        scelte: [
          { testo: "Ci vai a piedi (Felicità + 1, Energia - 2)", effetti: { felicita: 1, energia: -2 } },
          { testo: "Prendi i trasporti pubblici (Energia - 1)", effetti: { energia: -1 } }
        ]
      },
      {
        titolo: "Birkin Hermès",
        canzone: "Distrust - Path to Nowhere",
        testo: `As you travel down the street, heading to the shopping mall, you see your dream sitting behind a piece of cold and unforgiving glass: Birkin by Hermès, sitting there, proudly and beautifully. A foam of saliva wets your mouth: you not only want that, but you NEED that. However, what can an unempl*yed teenage girl do? That price is equivalent to… lots, tons of Adopt Me pets. Like, more than you can even imagine at this point.
            You are left to go back home.
        `,
        scelte: [
          { testo: "Desperately cry. (Happiness - 1, Energy - 1, Hp + 2)", effetti: { felicita: -1, energia: -1, hp: 2 } },
          { testo: "Be mad all day. (Happiness - 1, Energy + 1, Hp - 1)", effetti: { felicita: -1, energia: 1, hp: -1 } }
        ]
      }
    ],
    finale: {
      titolo: "Stardew Valley",
      canzone: "",
      testo: `When you got back home, you decided to stop being an unempl*yed lazy bum. 
          Four years later, you’re now a Stardew Valley streamer. You hop on cute cozy games for about 6 hours a day, making sure the chat goes just as wild as you for Pipi’s in-game NPC.
          Little did you know, you now own half of the fashion items you always wanted, which makes you frankly quite happy.
      `
    }
  },

  // ==================== ROUTE C ====================
  C: {
    scene: [
      {
        titolo: "Makeup",
        canzone: "La Notte Vola - Lorella Cuccarini",
        testo: `You decide, out of boredom, to check all your makeup items.
        Foundation, skin tint, tinted moisturizer, blush, mascara, lip balm, lip gloss…
        The time passes, and you ended up throwing away some old, unused, rotten and broken pieces. This sparked a thought: you threw away something, therefore you need a replacement, time to buy new and interesting stuff!
        `,
        scelte: [
          { testo: "Buy everything, now. (Happiness + 2, Hp - 1)", effetti: { felicita: 2, hp: -1 } },
          { testo: "Buy one thing at a time for the next weeks. (Happiness + 1)", effetti: { felicita: 1 } }
        ]
      },
      {
        titolo: "Maths",
        canzone: "Binary Data II - Alfonso Peduto",
        testo: `A day later, duty called again: not chemistry or biology, but <b>maths</b>. You struggled through second grade inequalities not too long ago, and now they started adding fractions and talking about functions and goddamn even logarithms and exponentials?!
            Despite someone calling that blindingly easy, you need effort. It was another tutoring day like others, where you did your exercises as well as possible. Your teacher pointed out a mistake and you fixed it:`,
        scelte: [
          { testo: "Thank the teacher (Kindness + 1, Energy - 1)", effetti: { bonta: 1, energia: -1} },
          { testo: "Keep going (Kindness - 1, Energy + 1)", effetti: { bonta: -1, energia: 1 } }
        ]
      },
      {
        titolo: "Baking",
        canzone: "In One Room - Path to Nowhere",
        testo: `At home, you decide to bake a carrot cake for your friends. Nothing makes you feel as happy as preparing something for someone else, even better if it implies baking!
        The cake starts to take form, while your nostrils get all soothed by the pleasant smell of sweets and cake.
        The following day, your friends eat the cake and enjoy it a lot!
        `,
        scelte: [
          { testo: "Cheer (Happiness + 1, Energy - 2, Kindness + 2)", effetti: { felicita: 1, energia: -2, bonta: 2 } },
          { testo: "Sit and watch them eat (Happiness + 2, Energy - 1, Kindness + 2)", effetti: { felicita: 2, energia: -1, bonta: 2 } }
        ]
      },
      {
        titolo: "Poland",
        canzone: "Zdążyć przed wschodem słońca - Myslovitz",
        testo: `Despite all its problems, you take pride in being Polish. Surely the cake might not have been a Polish recipe, but it’s undeniable that you’re happy to be of that culture, even with its gloomy and raw vibe. Why listen to American music when there’s Myslovitz?`,
        scelte: [
          { testo: "Argue online on the superiority of your country (Kindness - 2, Energy + 1)", effetti: { energia: 1, bonta: -2 } },
          { testo: "Eat Pierogi (Happiness + 1)", effetti: { felicita: 1 } }
        ]
      }
    ],
    finale: {
      titolo: "Pusheen Invasion",
      canzone: "",
      testo: `The odd sequence of events allowed an alien invasion. Pusheen kitties have descended, invading Warsaw as their first city (this time not New York like in the movies) and proceeded to overwhelm the Polish citizens with overloading cuteness and meows. Online people are jealous. A pusheen kitty enters your room, sits next to Pipi and makes you fall in utter feline bliss. You become a slave to cats, like the rest of humanity.
      <h2>[BAD ENDING]</h2>
      `
    }
  },

  // ==================== ROUTE D ====================
  D: {
    scene: [
      {
        titolo: "Dead Poets Society",
        canzone: "Harpy Hare - Yaelokre",
        testo: `You decide to rewatch Dead Poets Society for the hundredth time. The movie doesn’t change, you know the lines by memory, yet you’re attracted to that tragedy of fate: you can’t help but be a helpless witness of shattered dreams. As the scene in the snow approaches:`,
        scelte: [
          { testo: "Immediately cry, the movie is too much for you. (Hp - 1, Kindness + 1)", effetti: { hp: -1, bonta: 1 } },
          { testo: "Try to hold it in, and fail later. (Kindness + 1, Energy - 1)", effetti: { bonta: 1, energia: -1 } }
        ]
      },
      {
        titolo: "Hoffman",
        canzone: "Come Alive - San-z",
        testo: `After two weeks, you see Miss Hoffman. The teacher is mad, crazy, insane, unstable, yet you have to bear with her ramblings that by proxy make you go crazy as well. Another day, another yelling about a severely useless topic, this time not directed to you.`,
        scelte: [
          { testo: "Ignore it. (Hp - 1, Energy - 1)", effetti: { hp: -1, energia: -1 } },
          { testo: "Try to fight it (Hp - 1, Energy - 2, Happiness - 1, Kindness + 3)", effetti: { hp: -1, energia: -2, felicita: -1, bonta: 3 } }
        ]
      },
      {
        titolo: "Radiohead",
        canzone: "Weird Fishes - Radiohead",
        testo: `That same day, when you returned home, you decided to listen to Radiohead to calm yourself. Who are we kidding?! They are one of the best emotional discharges for you. An hour of listening and you felt better, even if the problem wasn’t solved, there’s always a group of sad Britishmen sadder than you. You like them a lot nonetheless.`,
        scelte: [
          { testo: "Listen to Jeff Buckley afterwards (Happiness + 1, Energy - 1)", effetti: { energia: -1, felicita: 1 } },
          { testo: "Listen to something else (Energy + 1)", effetti: { energia: 1 } }
        ]
      },
      {
        titolo: "Glitter",
        canzone: "Joyride - Path to Nowhere",
        testo: `Your life has always been glittery: there’s nothing as good as being covered in shiny little dots, like a model covered in pictures. Glitter on phone, notebooks, tablet, pens, Pipi, parents…
        Yet, this glitter starts to take a toll on your mind as you’re not sure how something that doesn’t shine is even supposed to look like. 
        `,
        scelte: [
          { testo: "Progressively stop using Glitter. (Happiness - 1, Energy + 2)", effetti: { felicita: -1, energia: 2 } },
          { testo: "Don’t care. (Happiness + 1)", effetti: { felicita: 1 } }
        ]
      }
    ],
    finale: {
      titolo: "Sudoku Professional",
      canzone: "All In Vague - The 1999",
      testo: `In the long long future, you didn’t end up becoming the person you wanted to be: money is good, but definitely not in richdom, you own some items you really like after years of saving up, you live with your dear partner and own multiple cats. Your job is a bit boring, days seem to blend together a bit, but that gives a kind of calmness and stability you’ve always secretly sought. Every morning, you do a sudoku, becoming secretly the best Polish sudoku player.
      <h2>[TRUE ENDING]</h2>`
    }
  }
};

// Scena comune, prima del finale
const NATALE = {
  titolo: "MERRY CHRISTMAS",
  canzone: "",
  testo: `<a href='https://youtu.be/Aq5WXmQQooo' target='_blank'>https://youtu.be/Aq5WXmQQooo</a>`,
  scelte: [
    { testo: "Merry Christmas! (Happiness + 1, Kindness + 1, Energy - 2)", effetti: { felicita: 1, bonta: 1, energia: -2 } },
    { testo: "I dislike Christmas. (Happiness - 2, Kindness - 1, Energy + 1)", effetti: { felicita: -2, bonta: -1, energia: 1 } }
  ]
};
