import Navbar from "@/components/Navbar";

import PageHero from "@/components/PageHero";
import ParallaxSection from "@/components/ParallaxSection";
import DecorSvg from "@/components/DecorSvg";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const menuJsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Zora Bila Menu",
  url: "https://zorabila.com/menu",
  hasMenuSection: [
    { "@type": "MenuSection", name: "Tasting Menus" },
    { "@type": "MenuSection", name: "Starters" },
    { "@type": "MenuSection", name: "Warm Dishes" },
    { "@type": "MenuSection", name: "Main Courses" },
    { "@type": "MenuSection", name: "Desserts" },
    { "@type": "MenuSection", name: "Wine List" },
    { "@type": "MenuSection", name: "Drinks" },
  ],
};

const chefsMenu = {
  image: "/images/5-courses.png",
  title: "Chef's Choice by Sandra & Dane",
  price: "95,00 €",
  descCro: "Fantastičan meni u 5 slijedova po izboru Chefa.",
  descEng: "A fantastic 5-course menu selected by our Chef.",
  noteCro: "Meni je dostupan i u gluten-free i veganskoj varijanti.",
  noteEng: "Menu is available in both gluten-free and vegan options.",
};

const splitMe = {
  title: "Split Me",
  subtitle: "za dvije osobe // for two",
  dishesCro: "BEEF TARTAR · VITELLO TONNATO · PORK SANDO · KROKETI OD BAKALARA · BRANCIN AU GRATIN",
  dishesEng: "beef tartare · vitello tonnato · pork sando · cod croquettes · sea bass au gratin",
  price: "75,00 €",
};

interface MenuItem {
  name: string;
  nameEng: string;
  price: string;
  descCro: string;
  descEng: string;
  vegetarian?: boolean;
}

const starters: MenuItem[] = [
  { name: "PINSA ROMANA", nameEng: "PINSA ROMANA", price: "18,00 €", descCro: "mozzarella, pršut, rikula, rajčica", descEng: "mozzarella, prosciutto, arugula, tomato" },
  { name: "BEEF TARTAR", nameEng: "BEEF TARTARE", price: "25,00 €", descCro: "fermentirani zeleni papar, dimljeni žumanjak, maslac", descEng: "fermented green pepper, smoked egg yolk, butter" },
  { name: "VITELLO TONNATO", nameEng: "VITELLO TONNATO", price: "24,00 €", descCro: "sous vide teletina, coulis od pečene paprike, mousse od tune", descEng: "sous-vide veal, roasted pepper coulis, tuna mousse" },
  { name: "PORK SANDO", nameEng: "PORK SANDO", price: "21,00 €", descCro: "trgana svinjetina, brioš, kewpie majoneza", descEng: "pulled pork, brioche, Kewpie mayonnaise" },
  { name: "CIKLA & PASTRVA", nameEng: "BEETROOT & TROUT", price: "25,00 €", descCro: "cikla, dimljena pastrva, kavijar od pastrve, gel od kruške, lješnjaci", descEng: "beetroot, smoked trout, trout caviar, pear gel, hazelnuts" },
  { name: "ŠKAMP & GLJIVA", nameEng: "SCAMPI & MUSHROOM", price: "29,00 €", descCro: "tartuf, gljive, škampi, celer", descEng: "truffle, mushrooms, scampi, celeriac" },
  { name: "CARPACCIO", nameEng: "CARPACCIO", price: "25,00 €", descCro: "emulzija od dagnji i kokosovog mlijeka, gel od mandarine, koromač", descEng: "mussel and coconut milk emulsion, mandarin gel, fennel" },
  { name: "TUNA TARTAR", nameEng: "TUNA TARTARE", price: "24,00 €", descCro: "hren, fermentirani daikon, ponzu", descEng: "horseradish, fermented daikon, ponzu" },
  { name: "JADRANSKI SKAGEN", nameEng: "ADRIATIC SKAGEN", price: "24,00 €", descCro: "brioš, kozice, butarga", descEng: "brioche, prawns, bottarga" },
];

const warmDishes: MenuItem[] = [
  { name: "RIŽOT S KOZICAMA", nameEng: "PRAWN RISOTTO", price: "26,00 €", descCro: "bisque od škampa", descEng: "scampi bisque" },
  { name: "KROKETI OD BAKALARA", nameEng: "COD CROQUETTES", price: "28,00 €", descCro: "aioli od češnjaka", descEng: "garlic aioli" },
  { name: "PASTA PLODOVI MORA", nameEng: "SEAFOOD PASTA", price: "26,00 €", descCro: "škampi, kozice, školjke", descEng: "scampi, prawns, shellfish" },
  { name: "SKRADINSKI RIŽOT", nameEng: "SKRADIN RISOTTO", price: "26,00 €", descCro: "dugo kuhani teleći rižot pripreman po izvornoj recepturi staroj preko stotinu godina", descEng: "slow-cooked veal risotto prepared according to the original recipe over a century old" },
  { name: "PACCHERI SA BIFTEKOM", nameEng: "PACCHERI WITH BEEFSTEAK", price: "26,00 €", descCro: "rezanci bifteka, umak, paprika, chilli", descEng: "beef strips, sauce, bell pepper, chilli" },
  { name: "GNUDI SA PRŠUTOM I TARTUFIMA", nameEng: "GNUDI WITH PROSCIUTTO AND TRUFFLES", price: "31,00 €", descCro: "", descEng: "" },
  { name: "PASTA SA SVJEŽIM TARTUFIMA", nameEng: "PASTA WITH FRESH TRUFFLES", price: "29,00 €", descCro: "", descEng: "" },
  { name: "RIŽOT S GLJIVAMA", nameEng: "MUSHROOM RISOTTO", price: "25,00 €", descCro: "jus od gljiva, fermentirana čičoka", descEng: "mushroom jus, fermented Jerusalem artichoke" },
];

const mainCourse: MenuItem[] = [
  { name: "BRANCIN AU GRATIN", nameEng: "SEA BASS AU GRATIN", price: "31,00 €", descCro: "riblji temeljac, maslac, sir gruyère, domaći njoki", descEng: "fish stock, butter, Gruyère cheese, homemade gnocchi" },
  { name: "BRUDET ZA DVIJE OSOBE", nameEng: "BRUDET FOR TWO", price: "95,00 €", descCro: "svježa bijela riba, škampi, školjke, kozice, palenta", descEng: "fresh white fish, scampi, shellfish, prawns, polenta" },
  { name: "CONFITIRANO PRASE ZA DVIJE OSOBE", nameEng: "CONFIT SUCKLING PIG FOR TWO", price: "65,00 €", descCro: "krumpir", descEng: "potatoes" },
  { name: "SARMA", nameEng: "SARMA", price: "21,00 €", descCro: "tradicionalno jelo na moderan način – goveđi obrazi, dugo pečena svinjska lopatica, dimljeni pire, jus", descEng: "a traditional dish done the modern way – beef cheeks, slow-roasted pork shoulder, smoked mash, jus" },
  { name: "BIFTEK", nameEng: "BEEFSTEAK", price: "39,00 €", descCro: "krema od pečene kapule, demi-glace, povrće", descEng: "roasted onion cream, demi-glace, vegetables" },
  { name: "JANJEĆI TART", nameEng: "LAMB TART", price: "31,00 €", descCro: "sporo pečena janjetina, krema od krumpira, jus, tartuf, ukiseljena koraba", descEng: "slow-roasted lamb, potato cream, jus, truffle, pickled kohlrabi" },
  { name: "STEAK OD CELERA", nameEng: "CELERIAC STEAK", price: "25,00 €", descCro: "veganski beurre blanc, bijeli miso", descEng: "vegan beurre blanc, white miso", vegetarian: true },
];

interface WineItem {
  name: string;
  region: string;
  glass?: string;
  bottle: string;
}

const sparklingWines: WineItem[] = [
  { name: "PJENUŠAC BREGH", region: "Bregovita hrvatska/Zagorje - PETRAČ - brut", glass: "8 €", bottle: "49 €" },
  { name: "PJENUŠAC BREGH ROSE", region: "Bregovita hrvatska/Zagorje - PETRAČ - brut", glass: "8 €", bottle: "49 €" },
  { name: "PJENUŠAC LITTERARII", region: "Nespeš / Kontinentalna Hrvatska - LITTERARII - suho/dry", bottle: "52 €" },
  { name: "JULES LAROSE", region: "Blanc de Blancs", bottle: "28 €" },
  { name: "TOMAC DIPLOMAT", region: "Kontinentalna Hrvatska - TOMAC - brut", bottle: "69 €" },
  { name: "BOUCHE CUVEE RESERVEE BRUT", region: "Francuska/Champagne - BOUCHÉ PÈRE ET FILS - brut", glass: "12 €", bottle: "69 €" },
];

const whiteWines: WineItem[] = [
  { name: "GRAŠEVINA PETRAČ", region: "Bregovita hrvatska/Zagorje - PETRAČ - suho/dry", glass: "5 €", bottle: "25 €" },
  { name: "ZLATARICA PILAČ", region: "Vrgorac / Dalmacija - PILAČ - suho/dry", bottle: "30 €" },
  { name: "DEBOTO MARKUS", region: "Dalmacija - MARKUS - suho/dry", bottle: "59 €" },
  { name: "POŠIP SV. IVAN", region: "Čara, Korčula / Dalmacija - ŠAIN MARELIĆ - suho/dry", bottle: "49 €" },
  { name: "POŠIP BRIME RIZMAN", region: "Komarna / Dalmacija - RIZMAN - suho/dry", bottle: "32 €" },
  { name: "POMALO MARKUS (maraština)", region: "Dalmacija - MARKUS - suho/dry", bottle: "65 €" },
  { name: "GRK", region: "Korčula / Dalmacija - MUŠIĆ - suho/dry", bottle: "56 €" },
  { name: "MALVAZIJA TOMAZ", region: "Istra - TOMAZ - suho/dry", glass: "8 €", bottle: "38 €" },
  { name: "MALVAZIJA MONI EMVASIS", region: "Istra / Bale - MENEGHETTI - suho/dry", glass: "10 €", bottle: "65 €" },
  { name: "MENEGHETTI WHITE (chardonnay, pinot blanc)", region: "Plešivica / Kontinentalna Hrvatska - R&J BOUTIQUE WINERY - suho/dry", glass: "11 €", bottle: "125 €" },
  { name: "SAUVIGNON BLANC LITTERARII", region: "Nespeš / Kontinentalna Hrvatska - LITTERARII - suho/dry", glass: "8 €", bottle: "35 €" },
  { name: "CHARDONNAY LITTERARII", region: "Nespeš / Kontinentalna Hrvatska - LITTERARII - suho/dry", glass: "8 €", bottle: "35 €" },
  { name: "CHARDONNAY PETRAČ", region: "Bregovita Hrvatska / Zagorje - PETRAČ - suho/dry", bottle: "45 €" },
  { name: "CHARDONNAY EMERITUS LITTERARII", region: "Nespeš / Kontinentalna Hrvatska - LITTERARII - suho/dry", bottle: "52 €" },
  { name: "CHABLIS ALBERT BICHOT", region: "Francuska - ALBERT BICHOT - suho/dry", bottle: "75 €" },
];

const roseWines: WineItem[] = [
  { name: "RUSULA ROSE organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", glass: "8 €", bottle: "44 €" },
  { name: "ROSE MARKUS", region: "Dalmacija - MARKUS - suho/dry", bottle: "60 €" },
];

const redWines: WineItem[] = [
  { name: "KARIZMA PETRAČ (Cabernet Sauvignon, Merlot)", region: "Bregovita hrvatska/Zagorje - PETRAČ - suho/dry", glass: "8 €", bottle: "40 €" },
  { name: "MERLOT CATTUNAR", region: "Istra - CATTUNAR - suho/dry", bottle: "32 €" },
  { name: "TRIBIDRAG organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", bottle: "69 €" },
  { name: "PLAVAC BRIME RIZMAN", region: "Komarna / Dalmacija - RIZMAN - suho/dry", bottle: "35 €" },
  { name: "SAGUL SELEKCIJA (Plavac Mali)", region: "Pelješac, Dalmacija - VIOLIĆ - suho/dry", bottle: "58 €" },
  { name: "PINOT CRNI LITTERARII", region: "Nespeš / Kontinentalna Hrvatska - LITTERARII - suho/dry", bottle: "52 €" },
  { name: "SYRAH RIZMAN organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", bottle: "70 €" },
  { name: "MENEGHETTI RED", region: "Bale / Istra - MENEGHETTI - suho/dry", bottle: "195 €" },
  { name: "ENIGMA PETRAČ", region: "Bregovita hrvatska/Zagorje - PETRAČ - suho/dry", bottle: "80 €" },
  { name: "999 PETRAČ LIMITED EDITION (Merlot)", region: "Bregovita hrvatska/Zagorje - PETRAČ - suho/dry", bottle: "149 €" },
  { name: "AMARONE LE ORIGIN", region: "Italija - FRATELLI BOLLA - suho/dry", bottle: "140 €" },
];

interface DessertWineItem {
  name: string;
  region: string;
  glass?: string;
  bottle?: string;
  halfBottle?: string;
}

const dessertWines: DessertWineItem[] = [
  { name: "DEGARRA BOMARY", region: "Zadar, Dalmacija - DEGARRA - slatko/sweet", glass: "9 €", bottle: "57 €" },
  { name: "MUŠKAT VALENTA", region: "Istra - VALENTA - suho/dry", halfBottle: "52 €" },
];

interface DrinkItem {
  name: string;
  sub?: string;
  size?: string;
  price: string;
}

const drinkSections: { titleCro: string; title: string; items: DrinkItem[] }[] = [
  {
    titleCro: "Voda", title: "Water", items: [
      { name: "NEGAZIRANA VODA RÖMERQUELLE", sub: "Römerquelle natural still water", size: "0,75 l", price: "6,50 €" },
      { name: "MINERALNA VODA RÖMERQUELLE", sub: "Römerquelle natural still water", size: "0,75 l", price: "6,50 €" },
      { name: "NEGAZIRANA VODA RÖMERQUELLE", sub: "Römerquelle natural still water", size: "0,33 l", price: "4 €" },
      { name: "MINERALNA VODA RÖMERQUELLE", sub: "Römerquelle natural still water", size: "0,33 l", price: "4 €" },
      { name: "ACQUA PANNA NEGAZIRANA VODA", sub: "Acqua Panna natural still water", size: "0,75 l", price: "10,50 €" },
      { name: "SAN PELLEGRINO MINERALNA VODA", sub: "San Pellegrino mineral water", size: "0,75 l", price: "10,50 €" },
    ],
  },
  {
    titleCro: "Long Drinks & Cocktails", title: "", items: [
      { name: "GEMIŠT", sub: "tradicionalno osvježavajuće piće, Graševina 0,2l, mineralna voda 0,1l // traditional refreshing drink, Graševina 0.2l, sparkling mineral water 0.1l", price: "6 €" },
      { name: "GIN MARE, TONIC 1724", price: "15 €" },
      { name: "HENDRICK'S GIN, THOMAS HENRY TONIC", price: "13 €" },
      { name: "TANQUERAY, SCHWEPPES TONIC", price: "11,50 €" },
      { name: "HUGO", sub: "domaći sok od bazge, pjenušac, mineralna voda, menta, limun // homemade elderflower juice, sparkling wine, sparkling mineral water, mint, lemon", price: "9,50 €" },
      { name: "D34", sub: "vodka, sok od limuna, mineralna voda // vodka, lemon juice, sparkling mineral water", price: "9,50 €" },
      { name: "AMARETTO SOUR", sub: "amaretto, šećerni sirup, limunov sok, bjelanjak // amaretto, sugar syrup, lemon juice, egg white", price: "13,50 €" },
      { name: "OLD FASHIONED", sub: "viski, šećerni sirup, angostura, naranča // whiskey, sugar syrup, Angostura bitters, orange", price: "10,50 €" },
      { name: "APEROL SPRITZ", price: "9,00 €" },
      { name: "TERANINO SPRITZ", price: "9,00 €" },
      { name: "PELIN & TO", sub: "Antique Pelinkovac, tonik, naranča // Antique Pelinkovac, tonic, orange", price: "11,50 €" },
      { name: "PALOMA", sub: "tekila, grejp, soda, limeta // tequila, grapefruit, soda, lime", price: "13 €" },
      { name: "MOJITO", sub: "rum, limeta, menta, šećerni sirup, mineralna voda // rum, lime, mint, sugar syrup, mineral water", price: "14,50 €" },
      { name: "NEGRONI", sub: "Campari, Vermouth, Gin, naranča // Campari, Vermouth, Gin, orange", price: "14,50 €" },
      { name: "ESPRESSO MARTINI", sub: "vodka, liker od kave, šećerni sirup, espresso // vodka, coffee liqueur, sugar syrup, espresso", price: "14 €" },
      { name: "MOSCOW MULE", sub: "vodka, limeta, ginger beer // vodka, lime, ginger beer", price: "13,50 €" },
    ],
  },
  {
    titleCro: "Kave, Sokovi, Pivo", title: "Coffee, Beverages, Beer", items: [
      { name: "ESPRESSO", size: "šalica / cup", price: "2 €" },
      { name: "KAVA S MLIJEKOM", sub: "Coffee with milk", size: "šalica / cup", price: "3 €" },
      { name: "AMERICANO", size: "šalica / cup", price: "3 €" },
      { name: "CAFFE LATTE", size: "šalica / cup", price: "4 €" },
      { name: "ČAJ", sub: "Tea", size: "šalica / cup", price: "4 €" },
      { name: "NESCAFÉ", size: "šalica / cup", price: "4 €" },
      { name: "SVJEŽE CIJEĐENI SOK", sub: "Freshly squeezed juice", size: "0,30 l", price: "5 €" },
      { name: "GAZIRANI SOKOVI", sub: "Soda drinks", size: "0,25 l", price: "5 €" },
      { name: "PRIRODNI SOKOVI", sub: "Natural juices", size: "0,20 l", price: "5 €" },
      { name: "SANDRIN SOK", sub: "Sandra’s juice", size: "0,30 l", price: "6 €" },
      { name: "LIMUNSKA TRAVA", sub: "Lemongrass", size: "0,33 l", price: "4 €" },
      { name: "HEINEKEN", size: "0,33 l", price: "7 €" },
      { name: "SAN SERVOLO", size: "0,50 l", price: "9 €" },
    ],
  },
  {
    titleCro: "Žestoka Alkoholna Pića", title: "Strong Alcoholic Drinks", items: [
      { name: "JOHNNIE WALKER BLACK LABEL", size: "0,03 l", price: "7 €" },
      { name: "JACK DANIELS", size: "0,03 l", price: "6 €" },
      { name: "CHIVAS", size: "0,03 l", price: "7 €" },
      { name: "GLENFIDDICH 15YO", size: "0,03 l", price: "11 €" },
      { name: "TALISKER", size: "0,03 l", price: "13 €" },
      { name: "ZACAPA", size: "0,03 l", price: "13 €" },
      { name: "VODKA GREY GOOSE", size: "0,03 l", price: "14 €" },
      { name: "BELUGA VODKA", size: "0,03 l", price: "14 €" },
      { name: "JÄGERMEISTER", size: "0,03 l", price: "4 €" },
      { name: "PELINKOVAC ANTIQUE", size: "0,03 l", price: "4 €" },
      { name: "ŠLJIVOVICA BARRIQUE", sub: "Plum brandy Barrique", size: "0,03 l", price: "13 €" },
      { name: "LIKERI, RAKIJE", sub: "Liqueurs, grappas", size: "0,03 l", price: "4 €" },
    ],
  },
];

const WineTable = ({ title, titleCro, wines }: { title: string; titleCro: string; wines: WineItem[] }) => (
  <div className="mb-16">
    <div className="text-center mb-10">
      <p className="text-gold font-cursive text-lg mb-2">wine list</p>
      <div className="flex items-center justify-center gap-4">
        <DecorSvg />
        <h3 className="text-lg md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
          {titleCro} // {title}
        </h3>
        <DecorSvg />
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gold/30">
            <th className="pb-3 text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 font-light">Wine</th>
            <th className="pb-3 text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 font-light hidden sm:table-cell">Region / Producer</th>
            <th className="pb-3 text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 font-light text-right">0.10l</th>
            <th className="pb-3 text-[10px] sm:text-xs uppercase tracking-widest text-foreground/50 font-light text-right">0.75l</th>
          </tr>
        </thead>
        <tbody>
          {wines.map((wine, i) => (
            <tr key={i} className="border-b border-border/20">
              <td className="py-4 pr-4">
                <p className="text-xs sm:text-sm uppercase tracking-wider font-medium text-foreground">{wine.name}</p>
                <p className="text-[10px] sm:text-xs text-foreground/40 font-light mt-1 sm:hidden">{wine.region}</p>
              </td>
              <td className="py-4 pr-4 text-foreground/50 font-light text-xs hidden sm:table-cell">{wine.region}</td>
              <td className="py-4 text-right text-gold font-light text-sm whitespace-nowrap">{wine.glass || "—"}</td>
              <td className="py-4 text-right text-gold font-light text-sm whitespace-nowrap">{wine.bottle}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const MenuSection = ({ title, items }: { title: string; items: MenuItem[] }) => (
  <div className="mb-16">
    <div className="text-center mb-10">
      <p className="text-gold font-cursive text-lg mb-2">a la carte</p>
      <div className="flex items-center justify-center gap-4">
        <DecorSvg />
        <h3 className="text-xl md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
          {title}
        </h3>
        <DecorSvg />
      </div>
    </div>
    <div className="space-y-8">
      {items.map((item, i) => (
        <div key={i} className="border-b border-border/30 pb-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-widest-xl font-medium text-foreground">
                {item.name} // {item.nameEng}
                {item.vegetarian && (
                  <span
                    className="ml-2 inline-block w-2 h-2 rounded-full bg-green-500 align-middle"
                    title="Vegetarian / Vegetarijansko"
                    aria-label="Vegetarian"
                  />
                )}
              </h4>
            </div>
            <span className="text-gold font-light text-sm sm:text-base ml-4 whitespace-nowrap">
              {item.price}
            </span>
          </div>
          {(item.descCro || item.descEng) && (
            <p className="text-foreground/50 font-light text-xs sm:text-sm leading-relaxed">
              {item.descCro} // {item.descEng}
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
);

const MenuPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Our Menu — Zora Bila Split"
        description="À la carte starters, warm dishes, mains, desserts, tasting menus and wine list at Zora Bila — modern Mediterranean cuisine in Split, Croatia."
        path="/menu"
        jsonLd={menuJsonLd}
      />
      <Navbar />
      

      <PageHero title="Our Menu" backgroundImage="/images/zora-bila-7.png" />

      {/* Welcome Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-center">
        <p className="text-gold font-cursive text-lg mb-2">welcome to</p>
        <div className="flex items-center justify-center gap-4 mb-4">
          <DecorSvg />
          <h2 className="text-2xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
            Zora Bila
          </h2>
          <DecorSvg />
        </div>
        <p className="text-foreground/60 font-light text-sm mb-10">by Sandra & Dane</p>

        <div className="text-foreground/70 font-light leading-relaxed space-y-4 text-sm sm:text-base max-w-3xl mx-auto">
          <p className="font-medium">
            As the restaurant chefs and owners we would like to offer you an unforgettable gastronomic 
            experience so we have created a couple of unique tasting menus in courses.
          </p>
          <p className="font-medium">
            We also recommend you to try the tasting menu because enjoying food, tastes and colors is 
            our life philosophy and our signature.
          </p>
          <p className="font-medium">
            If you wish, we shall match your menu with the premium wines of Croatian winemakers.
          </p>
          <p className="font-medium">
            Tasting menu is prepared only for the whole table, and it cannot be combined with our 
            a la carte offer. Enjoy!
          </p>
        </div>
      </section>

      {/* Tasting Menus */}
      <section className="bg-secondary/30 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold font-cursive text-lg mb-2">tasting menus</p>
            <div className="flex items-center justify-center gap-4">
              <DecorSvg />
              <h2 className="text-xl md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
                Degustacijski Meni // Tasting Menu
              </h2>
              <DecorSvg />
            </div>
          </div>

          <div className="text-center text-foreground/60 font-light text-sm leading-relaxed max-w-2xl mx-auto mb-12">
            <p>We recommend you to try the tasting menu because enjoying food, tastes and colours is our life philosophy and our signature.</p>
            <p className="mt-2">*Tasting menu is prepared only for the whole table, and it cannot be combined with our à la carte offer. Enjoy!</p>
            <p className="mt-2">Uz svaki degustacijski meni nudimo mogućnost sljubljivanja s premium hrvatskim vinima. // Wine pairing with top-quality Croatian wines is available with every tasting menu.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-3xl mx-auto">
            {/* Chef's Choice Menu */}
            <div className="text-center">
              <img
                src={chefsMenu.image}
                alt="Chef's Choice 5-course tasting menu"
                className="w-48 sm:w-56 h-48 sm:h-56 object-contain mx-auto mb-6"
                loading="lazy"
              />
              <p className="text-foreground/70 text-xs uppercase tracking-widest-xl mb-2 font-light">{chefsMenu.title}</p>
              <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-2">per person</p>
              <p className="text-gold text-3xl sm:text-4xl font-light mb-4">{chefsMenu.price}</p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed">{chefsMenu.descCro}</p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">{chefsMenu.descEng}</p>
              <p className="text-foreground/50 font-light text-xs leading-relaxed mt-4 italic">{chefsMenu.noteCro}</p>
              <p className="text-foreground/50 font-light text-xs leading-relaxed italic">{chefsMenu.noteEng}</p>
            </div>

            {/* Dish image */}
            <div className="flex items-center justify-center h-full">
              <img
                src="/images/menu-dish.jpg"
                alt="Featured dish"
                className="w-full rounded-lg object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="text-center mt-16 max-w-3xl mx-auto border-t border-gold/20 pt-12">
            <div className="flex items-center justify-center gap-4 mb-2">
              <DecorSvg />
              <h3 className="text-lg md:text-2xl uppercase tracking-widest-xl font-light text-foreground">{splitMe.title}</h3>
              <DecorSvg />
            </div>
            <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-4">{splitMe.subtitle}</p>
            <p className="text-foreground/80 text-xs sm:text-sm uppercase tracking-wider font-medium leading-relaxed">{splitMe.dishesCro}</p>
            <p className="text-foreground/50 font-light text-xs sm:text-sm mt-2">{splitMe.dishesEng}</p>
            <p className="text-gold text-2xl sm:text-3xl font-light mt-4">{splitMe.price}</p>
          </div>

        </div>
      </section>

      {/* Transition text */}
      <section className="py-12 text-center px-6">
        <p className="text-foreground/60 font-light text-sm sm:text-base max-w-2xl mx-auto">
          For all of you who are not in the mood for one of our tasting menus, we have put together an à la carte menu.
        </p>
      </section>

      {/* À La Carte Sections */}
      <section className="max-w-3xl mx-auto px-6 pb-16 sm:pb-24">
        <MenuSection title="Za Početak // For Starters" items={starters} />
      </section>

      {/* Parallax Image Break 1 */}
      <ParallaxSection backgroundImage="/images/menu-parallax-1.png" height="500px" speed={0.4} />

      <section className="max-w-3xl mx-auto px-6 pb-16 sm:pb-24">
        <MenuSection title="Toplo // Warm" items={warmDishes} />
        <MenuSection title="Za Glavno // Main Course" items={mainCourse} />
      </section>

      {/* Dessert */}
      <section className="max-w-3xl mx-auto px-6 py-16 sm:py-24 text-center">
        <p className="text-gold font-cursive text-lg mb-2">a la carte</p>
        <div className="flex items-center justify-center gap-4 mb-6">
          <DecorSvg />
          <h3 className="text-xl md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
            Slatko // Dolce
          </h3>
          <DecorSvg />
        </div>
        <p className="text-foreground/60 font-light text-sm leading-relaxed">
          Slatko prepuštamo inspiraciji dana – pitajte nas što se danas skriva u ponudi.
        </p>
        <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">
          Let our daily inspiration surprise you – ask about today's desserts.
        </p>
        <p className="text-foreground/40 font-light text-xs leading-relaxed mt-10">
          *Sva naša jela pripremamo od svježih, sezonskih sastojaka, te vam unaprijed zahvaljujemo na razumijevanju ukoliko neko od jela ponekad nije dostupno na meniju. // *All our dishes are prepared using fresh, seasonal ingredients, and we kindly ask for your understanding if any dish is occasionally unavailable on the menu.
        </p>
        <p className="text-foreground/40 font-light text-xs mt-3">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 align-middle mr-2" aria-hidden="true" />
          Vegetarijansko jelo // Vegetarian dish · Couvert 3,00 €
        </p>

      </section>

      {/* Parallax Image Break 2 */}
      <ParallaxSection backgroundImage="/images/menu-parallax-2.png" height="500px" speed={0.4} />

      {/* Wine & Champagne List */}
      <section className="bg-secondary/30 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold font-cursive text-2xl mb-4">wine & champagne</p>
            <div className="flex items-center justify-center gap-4">
              <DecorSvg />
              <h2 className="text-xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">
                Vinska Karta // Wine List
              </h2>
              <DecorSvg />
            </div>
          </div>

          <WineTable titleCro="Pjenušci & Šampanjci" title="Sparkling Wines and Champagnes" wines={sparklingWines} />
          <WineTable titleCro="Bijela Vina" title="White Wines" wines={whiteWines} />
          <WineTable titleCro="Rosé Vina" title="Rosé Wines" wines={roseWines} />
          <WineTable titleCro="Crvena Vina" title="Red Wines" wines={redWines} />

          {/* Dessert Wines */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <p className="text-gold font-cursive text-lg mb-2">wine list</p>
              <div className="flex items-center justify-center gap-4">
                <DecorSvg />
                <h3 className="text-lg md:text-2xl uppercase tracking-widest-xl font-light text-foreground">
                  Desertna Vina // Dessert Wines
                </h3>
                <DecorSvg />
              </div>
            </div>
            <div className="space-y-6">
              {dessertWines.map((wine, i) => (
                <div key={i} className="border-b border-border/20 pb-4">
                  <p className="text-xs sm:text-sm uppercase tracking-wider font-medium text-foreground">{wine.name}</p>
                  <p className="text-[10px] sm:text-xs text-foreground/40 font-light mt-1">{wine.region}</p>
                  <div className="flex gap-6 mt-2">
                    {wine.glass && <span className="text-gold font-light text-sm">0.10l: {wine.glass}</span>}
                    {wine.bottle && <span className="text-gold font-light text-sm">0.75l: {wine.bottle}</span>}
                    {wine.halfBottle && <span className="text-gold font-light text-sm">0.50l: {wine.halfBottle}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Drinks */}
          <div className="text-center mb-16 mt-8">
            <p className="text-gold font-cursive text-2xl mb-4">drinks</p>
            <div className="flex items-center justify-center gap-4">
              <DecorSvg />
              <h2 className="text-xl md:text-3xl uppercase tracking-widest-xl font-light text-foreground">Pića // Drink List</h2>
              <DecorSvg />
            </div>
          </div>
          {drinkSections.map((section) => (
            <div key={section.titleCro} className="mb-16">
              <div className="flex items-center justify-center gap-4 mb-10">
                <DecorSvg />
                <h3 className="text-lg md:text-2xl uppercase tracking-widest-xl font-light text-foreground text-center">
                  {section.titleCro}{section.title && ` // ${section.title}`}
                </h3>
                <DecorSvg />
              </div>
              <div className="space-y-4">
                {section.items.map((d, i) => (
                  <div key={i} className="flex justify-between items-start gap-4 border-b border-border/20 pb-4">
                    <div>
                      <p className="text-xs sm:text-sm uppercase tracking-wider font-medium text-foreground">{d.name}</p>
                      {d.sub && <p className="text-[10px] sm:text-xs text-foreground/40 font-light mt-1">{d.sub}</p>}
                    </div>
                    <div className="text-right whitespace-nowrap">
                      <span className="text-gold font-light text-sm">{d.price}</span>
                      {d.size && <p className="text-[10px] text-foreground/40 font-light mt-1">{d.size}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenuPage;
