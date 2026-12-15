import Image from "next/image";
import logoHands from "@/assets/logo-hands.png";

/** Two hands reaching for each other. Always shown beside the written name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src={logoHands}
      alt=""
      aria-hidden="true"
      priority
      sizes="10rem"
      className={`w-auto ${className ?? ""}`}
    />
  );
}
