function HUD({ score, timeLeft }) {
  return (
    <div className="absolute top-0 left-0 w-full flex justify-between p-6 z-20 text-white">

      <div className="bg-black/40 backdrop-blur-md px-6 py-3 rounded-xl text-2xl font-bold">
        SCORE: {score}
      </div>

      <div className="bg-black/40 backdrop-blur-md px-6 py-3 rounded-xl text-2xl font-bold">
        TIME: {timeLeft}
      </div>

    </div>
  );
}

export default HUD;