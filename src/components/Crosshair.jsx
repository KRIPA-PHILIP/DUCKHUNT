function Crosshair({ x, y }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: x - 20,
        top: y - 20,
      }}
    >
      <div className="w-10 h-10 border-2 border-red-500 rounded-full relative">

        <div className="absolute left-1/2 top-0 w-[2px] h-full bg-red-500 -translate-x-1/2" />

        <div className="absolute top-1/2 left-0 h-[2px] w-full bg-red-500 -translate-y-1/2" />

      </div>
    </div>
  );
}

export default Crosshair;