import { useEffect, useRef, useState } from "react";

const Hands = window.Hands;
const Camera = window.Camera;

import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  PINCH_THRESHOLD,
} from "../game/constants";

export default function useMediaPipe() {

  const videoRef = useRef(null);

  const [aimX, setAimX] = useState(CANVAS_WIDTH / 2);
  const [aimY, setAimY] = useState(CANVAS_HEIGHT / 2);

  const [isPinching, setIsPinching] = useState(false);

  const [handDetected, setHandDetected] = useState(false);

  useEffect(() => {

    if (!videoRef.current) return;

    const hands = new Hands({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7,
    });

    hands.onResults((results) => {

      if (!results.multiHandLandmarks?.length) {
        setHandDetected(false);
        return;
      }

      setHandDetected(true);

      const lm = results.multiHandLandmarks[0];

      const x = (1 - lm[8].x) * CANVAS_WIDTH;
      const y = lm[8].y * CANVAS_HEIGHT;

      setAimX(x);
      setAimY(y);

      const dist = Math.hypot(
        (lm[4].x - lm[8].x) * CANVAS_WIDTH,
        (lm[4].y - lm[8].y) * CANVAS_HEIGHT
      );

      setIsPinching(dist < PINCH_THRESHOLD);
    });

    const camera = new Camera(videoRef.current, {
      onFrame: async () => {
        await hands.send({ image: videoRef.current });
      },
      width: 640,
      height: 480,
    });

    camera.start();

  }, []);

  return {
    videoRef,
    aimX,
    aimY,
    isPinching,
    handDetected,
  };
}