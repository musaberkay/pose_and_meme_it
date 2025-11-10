import React from "react";

const CameraView = ({ videoRef, canvasRef, isActive, showOverlay = true }) => {
  return (
    <div
      className="relative w-full bg-black rounded-lg overflow-hidden"
      style={{ aspectRatio: "16/9" }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover transform scale-x-[-1]"
        playsInline
        muted
      />
      {showOverlay && (
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-none z-10 transform scale-x-[-1]"
        />
      )}
      {!isActive && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white">
          <div className="text-4xl md:text-6xl mb-4">📹</div>
          <p className="text-lg md:text-xl font-semibold">Camera is off</p>
        </div>
      )}
    </div>
  );
};

export default CameraView;
