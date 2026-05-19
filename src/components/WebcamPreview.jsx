function WebcamPreview({ videoRef }) {
  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      className="absolute bottom-5 right-5 w-48 rounded-xl border border-white/20 scale-x-[-1]"
    />
  );
}

export default WebcamPreview;