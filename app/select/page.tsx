import Link from "next/link";
import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";

const DIAMOND = "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)";

const tiles = [
  { label: "Demographics", href: "/analysis", pos: "left-[25.5%] top-0", bg: "bg-gray-200 hover:bg-gray-300" },
  { label: "Cosmetic Concerns", pos: "left-0 top-[25.5%]", bg: "bg-gray-100" },
  { label: "Skin Type Details", pos: "left-[51%] top-[25.5%]", bg: "bg-gray-100" },
  { label: "Weather", pos: "left-[25.5%] top-[51%]", bg: "bg-gray-100" },
];

const Select = () => (
  <main className="flex min-h-screen flex-col">
    <Header />

    <div className="px-6 pt-8 md:px-12">
      <h1 className="text-xl font-semibold uppercase tracking-tight">A.I. Analysis</h1>
      <p className="mt-3 text-sm uppercase leading-7">
        A.I. has estimated the following.
        <br />
        Fix estimated information if needed.
      </p>
    </div>

    <div className="flex flex-1 items-center justify-center px-4 py-6">
      <div className="relative aspect-square w-[min(92vw,640px)]">
        {tiles.map((tile) => {
          const className = `absolute flex h-[49%] w-[49%] items-center justify-center px-[12%] text-center text-xs font-semibold uppercase leading-tight transition-colors md:text-lg ${tile.pos} ${tile.bg}`;

          return tile.href ? (
            <Link
              key={tile.label}
              href={tile.href}
              className={className}
              style={{ clipPath: DIAMOND }}
            >
              {tile.label}
            </Link>
          ) : (
            <div
              key={tile.label}
              aria-disabled="true"
              className={className}
              style={{ clipPath: DIAMOND }}
            >
              {tile.label}
            </div>
          );
        })}
      </div>
    </div>

    <div className="flex items-end justify-between px-6 pb-10 md:px-12">
      <DiamondButton href="/result" label="BACK" direction="left" />
      <DiamondButton href="/analysis" label="GET SUMMARY" direction="right" />
    </div>
  </main>
);

export default Select;