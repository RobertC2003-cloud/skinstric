import Link from "next/link";

type Props = {
  href: string;
  label: string;
  direction: "left" | "right";
};

const DiamondButton = ({ href, label, direction }: Props) => {
  const diamond = (
    <span className="relative flex h-12 w-12 items-center justify-center">
      <span className="absolute h-8 w-8 rotate-45 border border-[#1a1b1c]" />
      <span
        className="relative h-2.5 w-2.5 bg-[#1a1b1c]"
        style={{
          clipPath:
            direction === "left"
              ? "polygon(100% 0, 0 50%, 100% 100%)"
              : "polygon(0 0, 100% 50%, 0 100%)",
        }}
      />
    </span>
  );

  return (
    <Link href={href} className="flex items-center gap-4 text-sm">
      {direction === "left" && diamond}
      <span>{label}</span>
      {direction === "right" && diamond}
    </Link>
  );
};

export default DiamondButton;