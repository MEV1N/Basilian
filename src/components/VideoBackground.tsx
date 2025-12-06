const VideoBackground = () => {
  return (
    <div className="absolute inset-0 z-0">
      {/* Gradient background instead of video */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
    </div>
  );
};

export default VideoBackground;
