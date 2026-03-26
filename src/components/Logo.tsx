import Image from "next/image";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { circle: 36, font: "text-lg" },
    md: { circle: 48, font: "text-2xl" },
    lg: { circle: 64, font: "text-4xl" },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-3">
      <Image
        src="/images/logo.jpg"
        alt="Sarıkaya Sigorta Logo"
        width={s.circle}
        height={s.circle}
        className="rounded-full border-2 border-white shadow-lg"
      />
      <div>
        <h1
          className={`font-heading font-bold text-primary ${s.font} leading-tight tracking-tight`}
        >
          SARIKAYA SİGORTA
        </h1>
      </div>
    </div>
  );
}
