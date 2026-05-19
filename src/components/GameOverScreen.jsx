function GameOverScreen({ score, onRestart }) {
  return (
    <div className="absolute inset-0 bg-[#A8B5A2] flex flex-col items-center justify-center z-50">

      <h1 className="text-[#2F4F4F] text-7xl font-black mb-6">
        GAME OVER
      </h1>

      <p className="text-[#3E4E3E] text-4xl font-bold mb-8">
        FINAL SCORE: {score}
      </p>

      <button
        onClick={onRestart}
        className="bg-[#556B2F] text-white px-12 py-5 rounded-2xl text-2xl font-bold shadow-xl hover:scale-105 transition"
      >
        PLAY AGAIN
      </button>

    </div>
  );
}

export default GameOverScreen;