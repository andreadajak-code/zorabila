import DecorSvg from "./DecorSvg";

interface PageHeroProps {
  title: string;
  backgroundImage: string;
}

const PageHero = ({ title, backgroundImage }: PageHeroProps) => {
  return (
    <section
      className="relative h-[50vh] md:h-[60vh] flex items-center justify-center bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black/25" />
      <div className="relative z-10 text-center">
        <div className="flex items-center justify-center gap-4">
          <DecorSvg />
          <h1 className="text-3xl sm:text-4xl md:text-5xl uppercase tracking-widest-xl font-light text-white">
            {title}
          </h1>
          <DecorSvg />
        </div>
      </div>
    </section>
  );
};

export default PageHero;
