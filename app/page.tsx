import Header from "@/components/Header";
import DiamondButton from "@/components/DiamondButton";

const Home = () => (
  <main className="relative flex min-h-screen flex-col overflow-hidden">
    <Header />

    <svg
      className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <polyline points="0,10 22,50 0,89" fill="none" stroke="#9ca3af"
        strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
      <polyline points="100,10 78,50 100,89" fill="none" stroke="#9ca3af"
        strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
    </svg>

    <div className="relative flex flex-1 items-center justify-between px-6 md:px-24">
      <div className="hidden md:block">
        <DiamondButton href="/" label="DISCOVER A.I." direction="left" />
      </div>
      <h1 className="mx-auto text-center text-6xl font-light tracking-tighter md:text-8xl lg:text-[130px] lg:leading-[1.05]">
        Sophisticated
        <br />
        skincare
      </h1>
      <div className="hidden md:block">
        <DiamondButton href="/testing" label="TAKE TEST" direction="right" />
      </div>
    </div>

    <p className="relative max-w-sm px-6 pb-10 text-xs uppercase leading-5 md:px-12">
      Skinstric developed an A.I. that creates a highly-personalized routine
      tailored to what your skin needs.
    </p>

    <div className="relative pb-10 text-center md:hidden">
      <DiamondButton href="/testing" label="TAKE TEST" direction="right" />
    </div>
  </main>
);

export default Home;