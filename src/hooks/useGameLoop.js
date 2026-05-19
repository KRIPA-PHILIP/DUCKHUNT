import { useEffect, useRef } from "react";

export default function useGameLoop(callback, isRunning = true) {

  const animationRef = useRef();

  useEffect(() => {

    if (!isRunning) return;

    const loop = () => {

      callback();

      animationRef.current =
        requestAnimationFrame(loop);
    };

    animationRef.current =
      requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };

  }, [callback, isRunning]);
}