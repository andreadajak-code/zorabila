import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";
import PageHero from "@/components/PageHero";
import DecorSvg from "@/components/DecorSvg";
import Footer from "@/components/Footer";

const tastingMenus = [
  {
    image: "/images/5-courses.png",
    badgeImage: null,
    price: "95 €",
    descCro: "Fantastičan meni u 5 slijedova po izboru Chefa.",
    descEng: "A fantastic 5-course menu selected by our Chef.",
  },
  {
    image: "/images/experience-menu.png",
    badgeImage: null,
    price: "145 €",
    descCro: "Sezonski degustacijski meni u 9 slijedova. Ljetno gastro iskustvo koje se kuša – i proživljava.",
    descEng: "Seasonal 9-Course Tasting Menu. A summer gastronomic experience to be tasted – and felt.",
  },
];

interface MenuItem {
  name: string;
  nameEng: string;
  price: string;
  descCro: string;
  descEng: string;
}

const starters: MenuItem[] = [
  { name: "PINSA ROMANA", nameEng: "PINSA ROMANA", price: "14,50 €", descCro: "mozzarela burrata, rikula, maslinovo ulje", descEng: "mozzarella burrata, arugula, olive oil" },
  { name: "VITELLO TONATO", nameEng: "VITELLO TONATO", price: "21,00 €", descCro: "teletina, tuna, čips od krumpira, kapari, ukiseljena cikla", descEng: "veal, tuna, potato chips, capers, pickled beetroot" },
  { name: "DIMLJENI BEEF TARTAR", nameEng: "SMOKED BEEF TARTARE", price: "24,00 €", descCro: "svježi ručno rezani biftek, selekcija začina, maslac", descEng: "fresh hand-cut beef fillet, spice selection, butter" },
  { name: "CIKLA & PASTRVA", nameEng: "BEET & TROUT", price: "21,00 €", descCro: "cikla punjena dimljenom pastrvom, kavijar od pastrve, gel od kruške, lješnjak", descEng: "beetroot stuffed with smoked trout, trout caviar, pear gel, hazelnut" },
  { name: "TUNA SASHIMI", nameEng: "TUNA SASHIMI", price: "24,00 €", descCro: "jabuka, đumbir, crumble, leche de tigre", descEng: "apple, ginger, crumble, leche de tigre" },
  { name: "CEVICHE", nameEng: "CEVICHE", price: "23,00 €", descCro: "bijela marinirana riba, korijander, limeta, papar, maraština, limunska trava", descEng: "white marinated fish, coriander, lime, pepper, maraština wine, lemongrass" },
];

const warmDishes: MenuItem[] = [
  { name: "RUSTIKALNI RIŽOTO SA ŠKAMPIMA", nameEng: "RUSTIC RISOTTO WITH LANGOUSTINES", price: "28,00 €", descCro: "", descEng: "" },
  { name: "DOMAĆI RAVIOLI SA BIJELOM RIBOM", nameEng: "HOMEMADE RAVIOLI WITH WHITE FISH", price: "31,00 €", descCro: "punjeni bijelom ribom, umak od jastoga, pjena od mora", descEng: "filled with white fish, lobster sauce, sea foam" },
  { name: "PASTA FRUTTI DI MARE", nameEng: "PASTA FRUTTI DI MARE", price: "25,00 €", descCro: "domaća tjestenina, školjke, škampi, kozice", descEng: "homemade pasta, clams, langoustines, shrimp" },
  { name: "ŠKAMP & GLJIVA", nameEng: "LANGOUSTINE & MUSHROOM", price: "31,00 €", descCro: "korjen peršina, tartufi, limeta, lješnjak, crni češnjak", descEng: "parsley root, truffle, lime, hazelnut, black garlic" },
  { name: "GNUDI", nameEng: "GNUDI", price: "31,00 €", descCro: "okruglice skute i ricotte, krema od parmezana, svježi tartuf", descEng: "ricotta and curd dumplings, parmesan cream, fresh truffle" },
  { name: "PACCERI SA BIFTEKOM", nameEng: "PACCHERI WITH BEEFSTEAK", price: "26,00 €", descCro: "rezanci bifteka, chilli, umak", descEng: "beef fillet strips, chilli, sauce" },
];

const mainCourse: MenuItem[] = [
  { name: "FILE BIJELE RIBE", nameEng: "WHITE FISH FILLET", price: "28,00 €", descCro: "pastrnjak, verzot, umak od maslaca i pjenušca", descEng: "parsnip, savoy cabbage, butter & sparkling wine sauce" },
  { name: "SIPA", nameEng: "CUTTLEFISH", price: "26,00 €", descCro: "grilana sipa punjena raguom od sipe, krema od blitve", descEng: "grilled cuttlefish stuffed with cuttlefish ragout, chard cream" },
  { name: "BRUDET ZA DVIJE OSOBE", nameEng: "BRODETTO (FISH STEW) FOR TWO", price: "85,00 €", descCro: "bijela riba, škampi, školjke, kozice, palenta", descEng: "white fish, langoustines, clams, shrimp, polenta" },
  { name: "BIFTEK", nameEng: "BEEFSTEAK", price: "38,00 €", descCro: "demi-glace umak, kombu alga, cvjetača, brokula", descEng: "demi-glace sauce, kombu seaweed, cauliflower, broccoli" },
  { name: "JANJEĆI TART", nameEng: "LAMB TART", price: "31,00 €", descCro: "sporo pečena janjetina, krema od krumpira, jus, tartuf", descEng: "slow-roasted lamb, potato cream, jus, truffle" },
];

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
      <Navbar />
      <ThemeToggle />

      <PageHero title="Our Menu" backgroundImage="/images/menu-hero.png" />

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {tastingMenus.map((menu, i) => (
              <div key={i} className="text-center">
                <img
                  src={menu.image}
                  alt={`Tasting menu ${i + 1}`}
                  className="w-48 sm:w-56 h-48 sm:h-56 object-contain mx-auto mb-6"
                  loading="lazy"
                />
                <p className="text-foreground/50 text-xs uppercase tracking-widest-xl mb-2">per person</p>
                <p className="text-gold text-3xl sm:text-4xl font-light mb-4">{menu.price}</p>
                <p className="text-foreground/60 font-light text-sm leading-relaxed">
                  {menu.descCro}
                </p>
                <p className="text-foreground/60 font-light text-sm leading-relaxed mt-1">
                  {menu.descEng}
                </p>
              </div>
            ))}
          </div>

          {/* Dish image between tasting and à la carte */}
          <div className="mt-16 max-w-3xl mx-auto">
            <img
              src="/images/menu-dish.jpg"
              alt="Featured dish"
              className="w-full object-cover"
              loading="lazy"
            />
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
        <MenuSection title="Toplo // Warm" items={warmDishes} />
        <MenuSection title="Za Glavno // Main Course" items={mainCourse} />

        {/* Dessert */}
        <div className="text-center py-12">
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
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenuPage;
