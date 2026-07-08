// Editorial placeholder card for a brand — Fraunces brand name on a warm,
// clay-toned gradient. Renders a real image when `image` is provided so it's
// a one-line swap per brand in the data file.

interface Props {
  brandName: string;
  image?: string;
  className?: string;
}

// Deterministic warm palette rotation so each brand feels distinct but on-tone.
const PALETTES = [
  "from-[#F4E3D0] via-[#F0DDD6] to-[#E9C9B4]", // blush → peach
  "from-[#E9D9C1] via-[#E4C9A6] to-[#D89B4A]/60", // sand → ochre
  "from-[#EEDBCC] via-[#E4B9A3] to-[#C06B4F]/60", // terracotta wash
  "from-[#E5E6D8] via-[#D5D9C0] to-[#8A9A7B]/50", // sage
  "from-[#F1E1CE] via-[#EAD1B3] to-[#D89B4A]/50", // warm ochre
  "from-[#EFE4D3] via-[#E7D4BC] to-[#BFA07A]/60", // clay
];

function paletteFor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTES[h % PALETTES.length];
}

export function BrandCardImage({ brandName, image, className = "" }: Props) {
  if (image) {
    return (
      <img
        src={image}
        alt={`${brandName} brand imagery`}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${className}`}
      />
    );
  }

  const palette = paletteFor(brandName);
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${palette} ${className}`}
    >
      {/* subtle clay-like grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5), transparent 45%), radial-gradient(circle at 80% 75%, rgba(58,50,43,0.14), transparent 55%)",
        }}
      />
      <div className="relative px-6 text-center">
        <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50">
          The Better Choice
        </div>
        <div className="mt-2 font-serif text-3xl leading-tight text-foreground/85 sm:text-4xl">
          {brandName}
        </div>
      </div>
    </div>
  );
}
