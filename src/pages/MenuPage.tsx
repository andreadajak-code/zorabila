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
  { name: "BEEF TARTAR", nameEng: "BEEF TARTARE", price: "25,00 €", descCro: "ručno rezani svježi biftek, začini, dimljeni maslac, katsuobushi", descEng: "hand-cut fresh beef tenderloin, spices, smoked butter, katsuobushi" },
  { name: "VITELLO TONNATO", nameEng: "VITELLO TONNATO", price: "24,00 €", descCro: "teletina rezana na carpaccio, krema od tune, začini", descEng: "carpaccio-style sliced veal, tuna cream, spices" },
  { name: "HOBOTNICA", nameEng: "OCTOPUS", price: "26,00 €", descCro: "pečena hobotnica, bob, krumpir, pangrattato", descEng: "baked octopus, fava beans, potatoes, pangrattato" },
  { name: "CIKLA & PASTRVA", nameEng: "BEETROOT & TROUT", price: "23,00 €", descCro: "cikla, dimljena pastrva, kavijar od pastrve, gel od kruške, lješnjaci", descEng: "beetroot, smoked trout, trout caviar, pear gel, hazelnuts" },
  { name: "JADRANSKI SKAGEN", nameEng: "ADRIATIC SKAGEN", price: "21,00 €", descCro: "brioš, kozice, butarga", descEng: "brioche, prawns, bottarga" },
  { name: "TUNA TARTAR", nameEng: "TUNA TARTARE", price: "24,00 €", descCro: "gazpacho od rajčica, dashi majoneza, fermentirana lubenica", descEng: "tomato gazpacho, dashi mayonnaise, fermented watermelon" },
  { name: "HLADNA BUZARA", nameEng: "COLD BUZARA", price: "28,00 €", descCro: "škampi, bijela juha od rajčica, fumat od školjki, granita od rajčica i verbene", descEng: "scampi, white tomato soup, shellfish fumet, tomato and verbena granita" },
  { name: "CEVICHE", nameEng: "CEVICHE", price: "25,00 €", descCro: "bijela riba, leche de tigre od zelene jabuke, ajoblanco, kompresirani krastavac", descEng: "white fish, green apple leche de tigre, ajoblanco, compressed cucumber" },
  { name: "CAPONATA", nameEng: "CAPONATA", price: "21,00 €", descCro: "balancane, masline, kapari, krema od pečene paprike", descEng: "eggplants, olives, capers, roasted pepper cream", vegetarian: true },
];

const warmDishes: MenuItem[] = [
  { name: "RAVIOLI OD BIJELE RIBE", nameEng: "WHITE FISH RAVIOLI", price: "32,00 €", descCro: "bisque od jastoga i škampa, hrskava salicornija, dimljeni poriluk, pjena od poriluka", descEng: "lobster and scampi bisque, crispy salicornia, smoked leek, leek foam" },
  { name: "RUSTIKALNI RIŽOT SA ŠKAMPIMA", nameEng: "RUSTIC LANGOUSTINE RISOTTO", price: "29,00 €", descCro: "tartar od škampa", descEng: "langoustine tartare" },
  { name: "PASTA PLODOVI MORA", nameEng: "SEAFOOD PASTA", price: "26,00 €", descCro: "škampi, kozice, školjke", descEng: "scampi, prawns, shellfish" },
  { name: "SIPA", nameEng: "CUTTLEFISH", price: "26,00 €", descCro: "krema od blitve, velute od bijele ribe, crumble od kakaovca", descEng: "Swiss chard cream, white fish velouté, cocoa crumble" },
  { name: "KROKETI OD ŠKAMPA", nameEng: "SCAMPI CROQUETTES", price: "28,00 €", descCro: "Mary Rose emulzija, limun", descEng: "Mary Rose emulsion, lemon" },
  { name: "SKRADINSKI RIŽOT", nameEng: "SKRADIN RISOTTO", price: "26,00 €", descCro: "dugo kuhani teleći rižot pripreman po izvornoj recepturi staroj preko stotinu godina", descEng: "slow-cooked veal risotto prepared according to the original recipe over a century old" },
  { name: "PACCHERI SA BIFTEKOM", nameEng: "PACCHERI WITH BEEFSTEAK", price: "26,00 €", descCro: "rezanci bifteka, umak, paprika, chilli", descEng: "beef strips, sauce, bell pepper, chilli" },
  { name: "GNUDI", nameEng: "GNUDI", price: "31,00 €", descCro: "okruglice od skute i ricotte, krema od parmezana, svježi tartuf", descEng: "curd and ricotta dumplings, Parmesan cream, fresh truffle" },
  { name: "PASTA SA SVJEŽIM TARTUFIMA", nameEng: "PASTA WITH FRESH TRUFFLES", price: "29,00 €", descCro: "", descEng: "" },
  { name: "MANISTRA NA \"POME\"", nameEng: "\"MANISTRA NA POME\" (TOMATO PASTA)", price: "21,00 €", descCro: "tradicionalno ljetno dalmatinsko jelo, bogati umak od rajčica, bosiljak", descEng: "traditional summer Dalmatian dish, rich tomato sauce, basil", vegetarian: true },
  { name: "DALMATINSKI VRT", nameEng: "DALMATIAN GARDEN", price: "24,00 €", descCro: "vege juha, grašak, menta, selekcija povrća", descEng: "veggie soup, peas, mint, selection of vegetables", vegetarian: true },
];

const mainCourse: MenuItem[] = [
  { name: "FILE BIJELE RIBE", nameEng: "WHITE FISH FILLET", price: "29,00 €", descCro: "beurre blanc od kukuruza, krema od pečenog celera, prženi kvasac, fermentirani koromač, heljda", descEng: "corn beurre blanc, roasted celeriac cream, fried yeast, fermented fennel, buckwheat" },
  { name: "JASTOG NA BUZARU", nameEng: "LOBSTER BUZARA", price: "80,00 €", descCro: "domaća tjestenina, jastog cca 400g, umak", descEng: "homemade pasta, lobster approx. 400g, sauce" },
  { name: "BRUDET ZA DVIJE OSOBE", nameEng: "BRUDET FOR TWO", price: "95,00 €", descCro: "svježa bijela riba, škampi, školjke, kozice, palenta", descEng: "fresh white fish, scampi, shellfish, prawns, polenta" },
  { name: "BIFTEK", nameEng: "BEEFSTEAK", price: "39,00 €", descCro: "tortica od krumpira (potatoes pavé), beef jus, krema od pečene kapule, bone marrow", descEng: "potato pavé, beef jus, roasted onion cream, bone marrow" },
  { name: "JANJEĆI TART", nameEng: "LAMB TART", price: "31,00 €", descCro: "sporo pečena janjetina, krema od krumpira, jus, tartuf, ukiseljena koraba", descEng: "slow-roasted lamb, potato cream, jus, truffle, pickled kohlrabi" },
  { name: "PUNJENA PAPRIKA", nameEng: "STUFFED PEPPER", price: "22,00 €", descCro: "heljda, crni grah, celer, bosiljak, umak od rajčica", descEng: "buckwheat, black beans, celery, basil, tomato sauce", vegetarian: true },
];

interface WineItem {
  name: string;
  region: string;
  glass?: string;
  bottle: string;
}

const sparklingWines: WineItem[] = [
  { name: "PJENUŠAC BREGH", region: "Bregovita hrvatska/Zagorje - PETRAČ - brut", glass: "8 €", bottle: "49 €" },
  { name: "ŠEMBER ROSE", region: "Kontinentalna Hrvatska - ŠEMBER - brut", bottle: "65 €" },
  { name: "TOMAC DIPLOMAT", region: "Kontinentalna Hrvatska - TOMAC - brut", bottle: "69 €" },
  { name: "PIENA", region: "Plešivica - DOBRA BERBA - brut", glass: "7 €", bottle: "39 €" },
  { name: "BOUCHE CUVEE RESERVEE BRUT", region: "France/Champagne - BOUCHÉ PÈRE ET FILS - brut", glass: "11 €", bottle: "69 €" },
  { name: "MOËT & CHANDON BRUT", region: "Francuska - MOËT & CHANDON - brut", bottle: "140 €" },
  { name: "VEUVE CLICQUOT", region: "Francuska - VEUVE CLICQUOT - brut", bottle: "170 €" },
];

const whiteWines: WineItem[] = [
  { name: "GRAŠEVINA PETRAČ", region: "Bregovita hrvatska/Zagorje - PETRAČ - suho/dry", glass: "7 €", bottle: "37 €" },
  { name: "ZLATARICA PILAČ", region: "Vrgorac/Dalmacija - PILAČ - suho/dry", bottle: "44 €" },
  { name: "POŠIP SV. IVAN", region: "Čara, Korčula / Dalmacija - ŠAIN MARELIĆ - suho/dry", bottle: "49 €" },
  { name: "POŠIP RIZMAN organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", glass: "9 €", bottle: "56 €" },
  { name: "POMALO MARKUS", region: "Dalmacija - MARKUS - suho/dry", bottle: "65 €" },
  { name: "GRK", region: "Korčula / Dalmacija - MUŠIĆ - suho/dry", bottle: "56 €" },
  { name: "MALVAZIJA DEKLIĆ", region: "Vižinada, Istra - DEKLIĆ - suho/dry", glass: "8 €", bottle: "49 €" },
  { name: "MALVAZIJA MONI EMVASIS 2018", region: "Istra / Bale - MENEGHETTI - suho/dry", bottle: "95 €" },
  { name: "INVICTUS (Chardonnay, Pinot Sivi, Rajski rizling, Sauvignon)", region: "Plešivica/Kontinentalna Hrvatska - R&J BOUTIQUE WINERY - suho/dry", bottle: "55 €" },
  { name: "SAUVIGNON BLANC LITTERARII", region: "Nespeš/Kontinentalna Hrvatska - LITTERARII - suho/dry", glass: "8 €", bottle: "41 €" },
  { name: "CHARDONNAY LITTERARII", region: "Nespeš/Kontinentalna Hrvatska - LITTERARII - suho/dry", glass: "8 €", bottle: "41 €" },
  { name: "CHARDONNAY PETRAČ", region: "Bregovita Hrvatska/Zagorje - PETRAČ - suho/dry", bottle: "45 €" },
  { name: "CHARDONNAY EMERITUS LITTERARII", region: "Nespeš/Kontinentalna Hrvatska - LITTERARII - suho/dry", bottle: "52 €" },
  { name: "CHABLIS ALBERT BICHOT", region: "Francuska - ALBERT BICHOT - suho/dry", bottle: "75 €" },
];

const roseWines: WineItem[] = [
  { name: "ROSE DK", region: "Kozol/Međimurje - DVANAJŠČAK - suho/dry", bottle: "39 €" },
  { name: "RUSULA ROSE organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", glass: "8 €", bottle: "44 €" },
  { name: "ROSE MARKUS", region: "Dalmacija - MARKUS - suho/dry", bottle: "60 €" },
];

const redWines: WineItem[] = [
  { name: "KARIZMA PETRAČ (Cabernet Sauvignon, Merlot)", region: "Bregovita hrvatska/Zagorje - PETRAČ - suho/dry", glass: "7 €", bottle: "44 €" },
  { name: "UNION RAKITIĆ", region: "Ribera del Duero, Španjolska - RAKITIĆ - suho/dry", glass: "11 €", bottle: "69 €" },
  { name: "KORLAT CABERNET SAUVIGNON", region: "Benkovac/Dalmacija - KORLAT - suho/dry", bottle: "53 €" },
  { name: "ZINFANDEL TESTAMENT organic", region: "Šibenik, Dalmacija - TESTAMENT - suho/dry", bottle: "130 €" },
  { name: "TRIBIDRAG organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", bottle: "69 €" },
  { name: "PLAVAC MALI TESTAMENT organic", region: "Šibenik/Dalmacija - TESTAMENT - suho/dry", bottle: "75 €" },
  { name: "SAGUL SELEKCIJA (Plavac Mali)", region: "Pelješac, Dalmacija - VIOLIĆ - suho/dry", bottle: "58 €" },
  { name: "PINOT CRNI LITTERARII", region: "Nespeš/Kontinentalna Hrvatska - LITTERARII - suho/dry", bottle: "52 €" },
  { name: "SYRAH RIZMAN organic", region: "Komarna / Dalmacija - RIZMAN - suho/dry", bottle: "70 €" },
  { name: "MENEGHETTI RED", region: "Bale/Istra - MENEGHETTI - suho/dry", bottle: "195 €" },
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* 5 Courses Menu */}
            <div className="text-center">
              <img
                src={tastingMenus[0].image}
                alt="Tasting menu 1"
                className="w-48 sm:w-56 h-48 sm:h-56 object-contain mx-auto mb-6"
                loading="lazy"
              />
              <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-2">per person</p>
              <p className="text-gold text-3xl sm:text-4xl font-light mb-4">{tastingMenus[0].price}</p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed">{tastingMenus[0].descCro}</p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">{tastingMenus[0].descEng}</p>
            </div>

            {/* Dish image in the middle */}
            <div className="flex items-center justify-center h-full">
              <img
                src="/images/menu-dish.jpg"
                alt="Featured dish"
                className="w-full rounded-lg object-cover"
                loading="lazy"
              />
            </div>

            {/* Experience Menu */}
            <div className="text-center">
              <img
                src={tastingMenus[1].image}
                alt="Tasting menu 2"
                className="w-48 sm:w-56 h-48 sm:h-56 object-contain mx-auto mb-6"
                loading="lazy"
              />
              <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-2">per person</p>
              <p className="text-gold text-3xl sm:text-4xl font-light mb-4">{tastingMenus[1].price}</p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed">{tastingMenus[1].descCro}</p>
              <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">{tastingMenus[1].descEng}</p>
            </div>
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
          Svakako pitajte svoje domaćine što imaju slatko u ponudi.
        </p>
        <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">
          Be sure to ask your hosts about the sweet treats they have available.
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
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenuPage;
