import { Coffee } from "lucide-react";

interface KopiLinkLogoProps {
  variant?: "dark" | "light";
  logoUrl?: string;
  size?: "sm" | "lg";
}

export function KopiLinkLogo({
  variant = "dark",
  logoUrl,
  size = "sm",
}: KopiLinkLogoProps) {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="Kopi Link"
        className={size === "lg" ? "h-24 w-auto object-contain mx-auto" : "h-9 w-auto object-contain"}
      />
    );
  }

  const isLight = variant === "light";

  if (size === "lg") {
    return (
      <div className="inline-flex flex-col items-center gap-3">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-3xl border shadow-xl ${
            isLight
              ? "border-[#E8D5C4]/30 bg-gradient-to-br from-[#6F452B] to-[#3A2316] text-[#FDE7B3]"
              : "border-[#E9E4DF] bg-[#6F452B] text-[#FFF6DF]"
          }`}
        >
          <Coffee className="h-10 w-10 stroke-[2.2]" />
        </div>
        <div className="flex items-baseline gap-1 font-[Poppins] text-5xl sm:text-6xl font-black tracking-tight">
          <span className={isLight ? "text-white" : "text-[#3A2316]"}>Kopi</span>
          <span className="text-[#E6A520]">Link</span>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
          isLight
            ? "bg-[#E6A520] text-[#22130C]"
            : "bg-[#6F452B] text-[#FFF6DF]"
        }`}
      >
        <Coffee className="h-5 w-5 stroke-[2.3]" />
      </span>
      <span className="font-[Poppins] text-xl font-extrabold tracking-tight">
        <span className={isLight ? "text-white" : "text-[#3A2316]"}>Kopi</span>
        <span className="text-[#E6A520]">Link</span>
      </span>
    </div>
  );
}
