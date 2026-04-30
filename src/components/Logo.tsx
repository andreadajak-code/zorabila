import { CSSProperties } from "react";

type LogoVariant = "wide" | "mobile" | "icon";

const SRC: Record<LogoVariant, string> = {
  wide: "/images/zora-bila-logo.svg",
  mobile: "/images/zora-bila-mobile-logo.svg",
  icon: "/zora-bila-icon.svg",
};

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  imgClassName?: string;
  /** "hover" = shine on hover, "loop" = continuous shine, "none" = no shine */
  shine?: "hover" | "loop" | "none";
  alt?: string;
}

const Logo = ({
  variant = "wide",
  className = "",
  imgClassName = "",
  shine = "hover",
  alt = "Zora Bila",
}: LogoProps) => {
  const src = SRC[variant];
  const shineClass =
    shine === "hover"
      ? "logo-shine logo-shine-hover"
      : shine === "loop"
        ? "logo-shine logo-shine-loop"
        : "";

  const style = { ["--logo-mask" as string]: `url(${src})` } as CSSProperties;

  return (
    <span className={`${shineClass} ${className}`} style={style}>
      <img src={src} alt={alt} className={imgClassName} />
    </span>
  );
};

export default Logo;
