import wordmark from "../../assets/brand/wordmark.svg";
import logoIcon from "../../assets/brand/logo-icon.svg";

function Brand({ size = 30, className = "", light = false }) {
  const scale = size / 30;

  return (
    <div className={`flex items-center gap-2 ${className}`} dir="ltr">
      <img
        src={wordmark}
        alt="Dorak"
        width={47.103 * scale}
        height={22 * scale}
        className={light ? "brightness-0 invert" : ""}
      />

      <img src={logoIcon} alt="" width={34.728 * scale} height={size} />
    </div>
  );
}

export default Brand;
