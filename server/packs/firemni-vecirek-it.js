// Balíček otázek: Firemní večírek IT — 5 kol po 10 otázkách, 4 možnosti (A–D).
// Přepsané z "kahoot_firemni_vecirek_IT.pdf".
// correct: index (0 = A, 1 = B, 2 = C, 3 = D) správné odpovědi.

const ROUNDS = [
  {
    title: "IT svět",
    subtitle: "Technologie, internet a digitální svět",
    questions: [
      {
        text: "Co znamená zkratka CPU?",
        options: [
          "Central Processing Unit",
          "Computer Personal Utility",
          "Core Program Unit",
          "Central Power User",
        ],
        correct: 0,
      },
      {
        text: "Která společnost vyvinula operační systém Android?",
        options: ["Apple", "Microsoft", "Google", "Samsung"],
        correct: 2,
      },
      {
        text: "Co je phishing?",
        options: [
          "Typ počítačového viru",
          "Podvodná snaha získat citlivé údaje",
          "Způsob šifrování dat",
          "Technologie pro rychlejší internet",
        ],
        correct: 1,
      },
      {
        text: "Kolik bitů má jeden byte?",
        options: ["4", "8", "16", "32"],
        correct: 1,
      },
      {
        text: "Která z těchto společností vlastní Instagram?",
        options: ["Google", "Amazon", "Meta", "Microsoft"],
        correct: 2,
      },
      {
        text: "Co znamená zkratka URL?",
        options: [
          "Universal Reference Link",
          "Uniform Resource Locator",
          "User Registered Location",
          "Unified Routing Language",
        ],
        correct: 1,
      },
      {
        text: "Který programovací jazyk má logo s hadem?",
        options: ["Java", "C++", "Python", "Ruby"],
        correct: 2,
      },
      {
        text: "Co je VPN?",
        options: [
          "Virtuální privátní síť",
          "Druh antivirového programu",
          "Operační systém",
          "Typ procesoru",
        ],
        correct: 0,
      },
      {
        text: "Který z těchto produktů není webový prohlížeč?",
        options: ["Firefox", "Safari", "Chrome", "Photoshop"],
        correct: 3,
      },
      {
        text: "Co znamená zkratka AI?",
        options: [
          "Automated Internet",
          "Artificial Intelligence",
          "Advanced Interface",
          "Algorithm Integration",
        ],
        correct: 1,
      },
    ],
  },
  {
    title: "Lifestyle",
    subtitle: "Jídlo, cestování, sport a každodenní život",
    questions: [
      {
        text: "Která země je původem sushi?",
        options: ["Čína", "Thajsko", "Japonsko", "Jižní Korea"],
        correct: 2,
      },
      {
        text: "Kolik minut trvá standardní fotbalový zápas bez nastavení?",
        options: ["80", "90", "100", "120"],
        correct: 1,
      },
      {
        text: "Které město je známé jako město kanálů?",
        options: ["Barcelona", "Amsterdam", "Benátky", "Lisabon"],
        correct: 2,
      },
      {
        text: "Který nápoj obsahuje tradičně nejvíce kofeinu na jeden běžný šálek?",
        options: ["Espresso", "Černý čaj", "Filtrovaná káva", "Zelený čaj"],
        correct: 2,
      },
      {
        text: "Jaká je přibližná maximální rychlost geparda?",
        options: ["60 km/h", "80 km/h", "90 km/h", "100–120 km/h"],
        correct: 3,
      },
      {
        text: "Kolik hráčů jednoho týmu je současně na hřišti při klasickém basketbalu?",
        options: ["4", "5", "6", "7"],
        correct: 1,
      },
      {
        text: "Které ovoce obsahuje nejvíce vitamínu C ze čtyř uvedených?",
        options: ["Pomeranč", "Kiwi", "Jahody", "Černý rybíz"],
        correct: 3,
      },
      {
        text: "Která země má nejvíce časových pásem včetně zámořských území?",
        options: ["Rusko", "USA", "Francie", "Čína"],
        correct: 2,
      },
      {
        text: "Jak se jmenuje japonské umění skládání papíru?",
        options: ["Ikebana", "Origami", "Bonsai", "Manga"],
        correct: 1,
      },
      {
        text: "Který sport se hraje na turnaji Wimbledon?",
        options: ["Golf", "Kriket", "Tenis", "Badminton"],
        correct: 2,
      },
    ],
  },
  {
    title: "Popkultura",
    subtitle: "Filmy, seriály, hudba a celebrity",
    questions: [
      {
        text: "Jak se jmenuje škola čar a kouzel v Harrym Potterovi?",
        options: ["Beauxbatons", "Bradavice", "Kruval", "Durmstrang"],
        correct: 1,
      },
      {
        text: "Která kapela nazpívala hit Bohemian Rhapsody?",
        options: ["The Beatles", "Queen", "ABBA", "The Rolling Stones"],
        correct: 1,
      },
      {
        text: "Jak se jmenuje hlavní postava seriálu Breaking Bad?",
        options: ["Saul Goodman", "Jesse Pinkman", "Walter White", "Mike Ehrmantraut"],
        correct: 2,
      },
      {
        text: "Který herec ztvárnil Iron Mana v Marvel filmech?",
        options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Ryan Reynolds"],
        correct: 1,
      },
      {
        text: "Který interpret vydal album Thriller?",
        options: ["Prince", "Michael Jackson", "Stevie Wonder", "Bruno Mars"],
        correct: 1,
      },
      {
        text: "Ve kterém filmu zazní slavná hláška „I'll be back“?",
        options: ["Rocky", "Terminátor", "Predátor", "Rambo"],
        correct: 1,
      },
      {
        text: "Jak se jmenuje fiktivní kontinent ze seriálu Hra o trůny, na kterém leží Zimohrad a Královo přístaviště?",
        options: ["Essos", "Westeros", "Valyria", "Sothoryos"],
        correct: 1,
      },
      {
        text: "Která zpěvačka je známá hitem Bad Romance?",
        options: ["Rihanna", "Beyoncé", "Lady Gaga", "Katy Perry"],
        correct: 2,
      },
      {
        text: "Jak se jmenuje kavárna, ve které se scházejí hlavní postavy seriálu Přátelé?",
        options: ["Central Perk", "Coffee House", "Manhattan Café", "Daily Grind"],
        correct: 0,
      },
      {
        text: "Který film získal Oscara za nejlepší film na 96. ročníku Oscarů v roce 2024?",
        options: ["Barbie", "Oppenheimer", "Poor Things", "Killers of the Flower Moon"],
        correct: 1,
      },
    ],
  },
  {
    title: "Geek vs. Reality",
    subtitle: "IT humor, technologie a situace ze života",
    questions: [
      {
        text: "Co znamená zkratka 404 v internetovém prostředí?",
        options: [
          "Server je přetížený",
          "Stránka nebyla nalezena",
          "Připojení je zabezpečené",
          "Uživatel nemá účet",
        ],
        correct: 1,
      },
      {
        text: "Co udělá většina IT techniků jako první, když něco nefunguje?",
        options: [
          "Zavolá právníkovi",
          "Přeinstaluje celý systém",
          "Restartuje zařízení",
          "Koupí nový počítač",
        ],
        correct: 2,
      },
      {
        text: "Jak se nazývá situace, kdy programátor hledá chybu v kódu?",
        options: ["Debugging", "Downloading", "Rendering", "Streaming"],
        correct: 0,
      },
      {
        text: "Co znamená zkratka LOL v internetové komunikaci?",
        options: ["Lots of Loading", "Laughing Out Loud", "Login Online", "League of Legends"],
        correct: 1,
      },
      {
        text: "Co je nejčastějším důvodem, proč člověk nemůže najít soubor na ploše?",
        options: [
          "Soubor se sám smazal",
          "Je uložený jinde, než si myslí",
          "Počítač ho zašifroval",
          "Windows ho přesunul do cloudu",
        ],
        correct: 1,
      },
      {
        text: "Která klávesová zkratka v systému Windows zamkne počítač?",
        options: ["Ctrl + L", "Alt + F4", "Win + L", "Ctrl + Shift + Esc"],
        correct: 2,
      },
      {
        text: "Co je CAPTCHA?",
        options: [
          "Programovací jazyk",
          "Test, který pomáhá rozlišit člověka od robota",
          "Typ počítačového viru",
          "Zabezpečení Wi-Fi",
        ],
        correct: 1,
      },
      {
        text: "Co se stane, když zapomenete heslo a nemáte nastavenou možnost jeho obnovy?",
        options: [
          "Počítač automaticky vytvoří nové",
          "Heslo se zobrazí v e-mailu",
          "Obnova přístupu může být velmi komplikovaná",
          "Heslo se po 24 hodinách resetuje",
        ],
        correct: 2,
      },
      {
        text: "Co znamená zkratka FAQ?",
        options: [
          "Frequently Asked Questions",
          "Fast Access Query",
          "Full Application Quality",
          "File Access Queue",
        ],
        correct: 0,
      },
      {
        text: "Co je největší noční můrou při online meetingu?",
        options: [
          "Nefunkční kamera",
          "Zapnutý mikrofon, když si myslíte, že je vypnutý",
          "Příliš mnoho účastníků",
          "Sdílení prezentace",
        ],
        correct: 1,
      },
    ],
  },
  {
    title: "Finální challenge",
    subtitle: "Mix vědomostí, logiky a zákeřných otázek",
    questions: [
      {
        text: "Kolik měsíců v roce má 28 dní?",
        options: ["1", "2", "6", "12"],
        correct: 3,
      },
      {
        text: "Která planeta sluneční soustavy je největší?",
        options: ["Saturn", "Jupiter", "Neptun", "Země"],
        correct: 1,
      },
      {
        text: "Kolik nul má jedna miliarda?",
        options: ["6", "8", "9", "12"],
        correct: 2,
      },
      {
        text: "Který stát má tvar připomínající botu?",
        options: ["Řecko", "Itálie", "Portugalsko", "Chorvatsko"],
        correct: 1,
      },
      {
        text: "Pokud 5 strojů vyrobí 5 výrobků za 5 minut, za jak dlouho vyrobí 100 strojů 100 výrobků?",
        options: ["5 minut", "20 minut", "50 minut", "100 minut"],
        correct: 0,
      },
      {
        text: "Jaká je chemická značka zlata?",
        options: ["Ag", "Fe", "Au", "Gd"],
        correct: 2,
      },
      {
        text: "Které z těchto zvířat neumí skákat?",
        options: ["Slon", "Klokan", "Zajíc", "Kočka"],
        correct: 0,
      },
      {
        text: "Jaký je nejpoužívanější jazyk na světě podle počtu rodilých mluvčích?",
        options: ["Angličtina", "Španělština", "Hindština", "Mandarínská čínština"],
        correct: 3,
      },
      {
        text: "Kolik políček má klasická šachovnice?",
        options: ["48", "56", "64", "72"],
        correct: 2,
      },
      {
        text: "Co je těžší: kilogram železa, nebo kilogram peří?",
        options: ["Železo", "Peří", "Váží stejně", "Záleží na teplotě"],
        correct: 2,
      },
    ],
  },
];

module.exports = {
  id: "firemni-vecirek-it",
  title: "Firemní večírek IT",
  rounds: ROUNDS,
};
