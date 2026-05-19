import { useEffect, useRef, useState } from "react";

import Crosshair from "./Crosshair";
import HUD from "./HUD";
import WebcamPreview from "./WebcamPreview";
import StartScreen from "./StartScreen";
import GameOverScreen from "./GameOverScreen";

import useMediaPipe from "../hooks/useMediaPipe";

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  GAME_DURATION,
  GAME_STATES,
} from "../game/constants";

import {
  createDuck,
  updateDuck,
} from "../game/duck";

import { isHit } from "../game/collision";

function GameCanvas() {

  const canvasRef = useRef(null);

  const {
    videoRef,
    aimX,
    aimY,
    isPinching,
  } = useMediaPipe();

  const [gameState, setGameState] = useState(
    GAME_STATES.START
  );

  const [score, setScore] = useState(0);

  const [timeLeft, setTimeLeft] = useState(
    GAME_DURATION
  );

  const [duck, setDuck] = useState(
    createDuck()
  );

  const [canShoot, setCanShoot] =
    useState(true);

  // START GAME
  const startGame = () => {

    setScore(0);

    setTimeLeft(GAME_DURATION);

    setDuck(createDuck());

    setGameState(
      GAME_STATES.PLAYING
    );
  };

  // GAME TIMER
  useEffect(() => {

    if (
      gameState !==
      GAME_STATES.PLAYING
    )
      return;

    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        if (prev <= 1) {

          clearInterval(timer);

          setGameState(
            GAME_STATES.GAME_OVER
          );

          return 0;
        }

        return prev - 1;
      });

    }, 1000);

    return () =>
      clearInterval(timer);

  }, [gameState]);

  // SHOOTING SYSTEM
  useEffect(() => {

    if (
      gameState !==
      GAME_STATES.PLAYING
    )
      return;

    // RESET SHOOT
    if (!isPinching) {

      setCanShoot(true);

      return;
    }

    // PREVENT RAPID FIRE
    if (!canShoot) return;

    setCanShoot(false);

    // HIT DETECTION
    if (
      duck &&
      isHit(aimX, aimY, duck)
    ) {

      setScore(
        (prev) => prev + 10
      );

      // HIDE DEAD DUCK
      setDuck({
        ...duck,
        x: -9999,
        y: -9999,
      });

      // SPAWN NEW DUCK
      setTimeout(() => {

        setDuck(createDuck());

      }, 300);
    }

  }, [
    isPinching,
    canShoot,
    aimX,
    aimY,
    duck,
    gameState,
  ]);

  // GAME LOOP
  useEffect(() => {

    if (
      gameState !==
      GAME_STATES.PLAYING
    )
      return;

    let animationFrameId;

    const render = () => {

      const canvas =
        canvasRef.current;

      if (!canvas) return;

      const ctx =
        canvas.getContext("2d");

      // CLEAR
      ctx.clearRect(
        0,
        0,
        CANVAS_WIDTH,
        CANVAS_HEIGHT
      );

      // SKY
      ctx.fillStyle = "#87CEEB";

      ctx.fillRect(
        0,
        0,
        CANVAS_WIDTH,
        CANVAS_HEIGHT
      );

      // GROUND
      ctx.fillStyle = "#32CD32";

      ctx.fillRect(
        0,
        CANVAS_HEIGHT - 100,
        CANVAS_WIDTH,
        100
      );

      // SUN
      ctx.beginPath();

      ctx.fillStyle = "#FFD54F";

      ctx.arc(
        900,
        100,
        50,
        0,
        Math.PI * 2
      );

      ctx.fill();

      // CLOUD
      ctx.beginPath();

      ctx.fillStyle = "white";

      ctx.arc(180, 90, 30, 0, Math.PI * 2);
      ctx.arc(220, 80, 40, 0, Math.PI * 2);
      ctx.arc(260, 90, 30, 0, Math.PI * 2);

      ctx.fill();

      // UPDATE DUCK
      if (!duck) {

        animationFrameId =
          requestAnimationFrame(render);

        return;
      }

      const updatedDuck =
        updateDuck(duck);

      setDuck(updatedDuck);

      // BODY
      ctx.beginPath();

      ctx.fillStyle = "#FFEB3B";

      ctx.ellipse(
        updatedDuck.x,
        updatedDuck.y,
        40,
        28,
        0,
        0,
        Math.PI * 2
      );

      ctx.fill();

      // HEAD
      ctx.beginPath();

      ctx.arc(
        updatedDuck.x + 32,
        updatedDuck.y - 18,
        18,
        0,
        Math.PI * 2
      );

      ctx.fill();

      // BEAK
      ctx.beginPath();

      ctx.fillStyle = "#FF8C00";

      ctx.moveTo(
        updatedDuck.x + 46,
        updatedDuck.y - 14
      );

      ctx.lineTo(
        updatedDuck.x + 62,
        updatedDuck.y - 10
      );

      ctx.lineTo(
        updatedDuck.x + 46,
        updatedDuck.y - 6
      );

      ctx.closePath();

      ctx.fill();

      // EYE
      ctx.beginPath();

      ctx.fillStyle = "black";

      ctx.arc(
        updatedDuck.x + 36,
        updatedDuck.y - 22,
        3,
        0,
        Math.PI * 2
      );

      ctx.fill();

      // WING
      ctx.beginPath();

      ctx.fillStyle = "#FBC02D";

      ctx.ellipse(
        updatedDuck.x - 8,
        updatedDuck.y + 2,
        18,
        12,
        -0.5,
        0,
        Math.PI * 2
      );

      ctx.fill();

      // TAIL
      ctx.beginPath();

      ctx.fillStyle = "#F57F17";

      ctx.moveTo(
        updatedDuck.x - 40,
        updatedDuck.y - 5
      );

      ctx.lineTo(
        updatedDuck.x - 58,
        updatedDuck.y - 18
      );

      ctx.lineTo(
        updatedDuck.x - 48,
        updatedDuck.y + 5
      );

      ctx.closePath();

      ctx.fill();

      animationFrameId =
        requestAnimationFrame(
          render
        );
    };

    render();

    return () =>
      cancelAnimationFrame(
        animationFrameId
      );

  }, [duck, gameState]);

  return (
    <div className="w-screen h-screen bg-sky-300 flex items-center justify-center overflow-hidden relative">

      {/* CANVAS */}
      <canvas
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        className="border-8 border-green-500 rounded-3xl shadow-2xl bg-sky-200"
      />

      {/* HUD */}
      {gameState ===
        GAME_STATES.PLAYING && (
        <HUD
          score={score}
          timeLeft={timeLeft}
        />
      )}

      {/* CROSSHAIR */}
      {gameState ===
        GAME_STATES.PLAYING && (
        <Crosshair
          x={
            aimX +
            (window.innerWidth -
              CANVAS_WIDTH) /
              2
          }
          y={
            aimY +
            (window.innerHeight -
              CANVAS_HEIGHT) /
              2
          }
        />
      )}

      {/* WEBCAM */}
      <WebcamPreview
        videoRef={videoRef}
      />

      {/* START SCREEN */}
      {gameState ===
        GAME_STATES.START && (
        <StartScreen
          onStart={startGame}
        />
      )}

      {/* GAME OVER */}
      {gameState ===
        GAME_STATES.GAME_OVER && (
        <GameOverScreen
          score={score}
          onRestart={startGame}
        />
      )}
    </div>
  );
}

export default GameCanvas;