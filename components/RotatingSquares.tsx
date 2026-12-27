const squares = [
  { inset: "inset-0", anim: "animate-[spin_60s_linear_infinite]", op: "opacity-40" },
  { inset: "inset-6", anim: "animate-[spin_90s_linear_infinite_reverse]", op: "opacity-25" },
  { inset: "inset-12", anim: "animate-[spin_120s_linear_infinite]", op: "opacity-15" },
];

const RotatingSquares = () => (
  <div className="pointer-events-none absolute inset-0">
    {squares.map((s, i) => (
      <div
        key={i}
        className={`absolute border border-dotted border-gray-700 ${s.inset} ${s.anim} ${s.op}`}
      />
    ))}
  </div>
);

export default RotatingSquares;