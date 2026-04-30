import Logo from "./Logo";

const LoadingScreen = ({ label }: { label?: string }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6">
      <div className="logo-breathe">
        <Logo variant="icon" shine="loop" imgClassName="w-20 h-20 sm:w-24 sm:h-24" />
      </div>
      {label && (
        <p className="text-foreground/40 text-[10px] uppercase tracking-widest-xl font-light">
          {label}
        </p>
      )}
    </div>
  );
};

export default LoadingScreen;
