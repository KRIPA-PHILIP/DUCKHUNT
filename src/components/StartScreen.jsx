function StartScreen({ onStart }) {
  return (
    <div className="absolute inset-0 bg-[#A8B5A2] flex flex-col items-center justify-center z-50 px-6 text-center">

      {/* LOGO + TITLE */}
      <div className="flex items-center gap-4 mb-4">

        <a
          href="https://wisedreamerz.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/logo-dark.webp"
            alt="Company Logo"
            className="w-20 h-20 object-contain"
          />
        </a>

        <h1 className="text-6xl font-black text-[#2F4F4F] tracking-widest">
          DUCK<span className="text-[#556B2F]">STRIKE</span>
        </h1>

      </div>

      {/* SUBTITLE */}
      <p className="text-[#3E4E3E] text-xl font-semibold mb-8">
        Gesture Controlled Duck Hunt
      </p>

      {/* START BUTTON */}
      <button
        onClick={onStart}
        className="bg-[#556B2F] text-white font-bold px-12 py-5 rounded-2xl text-2xl shadow-xl hover:scale-105 transition"
      >
        START GAME
      </button>

      {/* RULES */}
  <div className="mt-10 text-[#2F4F4F] text-lg font-medium flex gap-8 flex-wrap justify-center">

  <p>Aim - Move hand</p>

  <p> Shoot - Pinch fingers</p>

  <p>Score - +10 points </p>

</div>

{/* FOOTER */}
<div className="absolute bottom-8 text-center">

  <h2 className="text-[#2F4F4F] text-2xl font-black tracking-wider">
    WISEDREAMERZ
  </h2>

  <p className="text-[#3E4E3E] text-sm mt-2">
    Crafted by WiseDreamerZ - powered by vision,
    interaction, and intelligent experiences
  </p>

</div>

    </div>
  );
}

export default StartScreen;