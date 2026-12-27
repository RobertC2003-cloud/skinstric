import Link from "next/link";

type Props = { section?: string };

const Header = ({ section = "INTRO" }: Props) => (
  <header className="flex items-start justify-between px-6 pt-6 md:px-12">
    <div className="flex items-center gap-4 text-xs font-semibold tracking-tight">
      <Link href="/">SKINSTRIC</Link>
      <span className="text-gray-500">[ {section} ]</span>
    </div>
    <Link
      href="/testing"
      className="bg-[#1a1b1c] px-4 py-3 text-[10px] font-semibold text-white"
    >
      ENTER CODE
    </Link>
  </header>
);

export default Header;