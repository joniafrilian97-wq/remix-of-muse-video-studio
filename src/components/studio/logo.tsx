import logo from "@/assets/aiverseart-mark.png.asset.json";

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return <img src={logo.url} alt="AIVERSEART" className={`${className} object-contain`} />;
}
