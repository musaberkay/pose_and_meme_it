import React, { useState, useRef, useEffect } from "react";
import { PoseLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { useCamera } from "../hooks/useCamera";
import { analyzePose } from "../utils/poseDetection";
import { initMediaPipe } from "../utils/mediapipeConfig";
import CameraView from "./CameraView";
import DetectedMemeDisplay from "./DetectedMemeDisplay";
import MemeCard from "./MemeCard";
import CustomMemeForm from "./CustomMemeForm";
import PoseInstructions from "./PoseInstructions";

const MemePoseDetector = () => {
  const [detectedMeme, setDetectedMeme] = useState(null);
  const [memes, setMemes] = useState([
    {
      id: 1,
      name: "Cooked Dog",
      image: "https://media.tenor.com/rTiJiuEiC0QAAAAe/dog-happy.png",
      pose: "ashamed",
      description: "Ashamed pose - look to your left side with closed eyes",
    },
    {
      id: 2,
      name: "Shocked Guy",
      image: "https://i.imgflip.com/7u7caf.png",
      pose: "shocked",
      description: "Hands on head, surprised expression",
    },
    {
      id: 3,
      name: "Roll Safe",
      image:
        "https://pyxis.nymag.com/v1/imgs/d6a/dc7/4a5001b7beea096457f480c8808572428b-09-roll-safe.rsquare.w400.jpg",
      pose: "roll_safe",
      description: "Pointing at head/temple",
    },
  ]);
  const [customMemeUrl, setCustomMemeUrl] = useState("");
  const [customMemeName, setCustomMemeName] = useState("");
  const [poseConfidence, setPoseConfidence] = useState(0);
  const [currentPose, setCurrentPose] = useState("None");

  const { isActive, error, videoRef, startCamera, stopCamera } = useCamera();
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const poseLandmarkerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      stopCamera();
    };
  }, [stopCamera]);

  const handleStartCamera = async () => {
    await startCamera();
    await handleInitMediaPipe();
  };

  const handleInitMediaPipe = async () => {
    try {
      const poseLandmarker = await initMediaPipe(
        PoseLandmarker,
        FilesetResolver
      );
      poseLandmarkerRef.current = poseLandmarker;
      onPoseResults();
    } catch (err) {
      console.error("MediaPipe initialization failed:", err);
    }
  };

  const onPoseResults = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;

    // Wait until video has dimensions
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      requestAnimationFrame(onPoseResults);
      return;
    }

    const detect = async () => {
      if (!poseLandmarkerRef.current) {
        animationRef.current = requestAnimationFrame(detect);
        return;
      }

      if (video.readyState >= 2) {
        const w = video.videoWidth;
        const h = video.videoHeight;

        if (canvas && ctx) {
          // Remove any CSS transforms for debugging first
          canvas.style.transform = "";
          video.style.transform = "";
          canvas.width = w;
          canvas.height = h;
          ctx.clearRect(0, 0, w, h);
        }

        const results = await poseLandmarkerRef.current.detectForVideo(
          video,
          performance.now()
        );

        if (results.landmarks?.length) {
          const lm = results.landmarks[0];

          // DEBUG: log first landmark once
          if (!window._loggedLM) {
            console.log("Sample landmark", lm[0]);
            window._loggedLM = true;
          }

          if (canvas && ctx) {
            // Draw points
            ctx.fillStyle = "#00FF55";
            ctx.strokeStyle = "#00FF55";
            for (let i = 0; i < lm.length; i++) {
              const x = lm[i].x * w;
              const y = lm[i].y * h;
              ctx.beginPath();
              ctx.arc(x, y, 4, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const poseResult = analyzePose(lm, memes);
          setCurrentPose(poseResult.pose);
          setPoseConfidence(poseResult.confidence);
          setDetectedMeme(poseResult.meme);
        } else {
          if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
          setCurrentPose("None");
          setPoseConfidence(0);
          setDetectedMeme(null);
        }
      }

      animationRef.current = requestAnimationFrame(detect);
    };

    detect();
  };

  const addCustomMeme = () => {
    if (customMemeUrl && customMemeName) {
      const newMeme = {
        id: Date.now(),
        name: customMemeName,
        image: customMemeUrl,
        pose: "roll_safe",
        description: "Custom meme",
      };
      setMemes([...memes, newMeme]);
      setCustomMemeUrl("");
      setCustomMemeName("");
    }
  };

  const deleteMeme = (id) => {
    setMemes(memes.filter((m) => m.id !== id));
  };

  return (
    <div className=" w-full bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 pb-12">
      <div className="w-full h-full px-4 py-6 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 drop-shadow-lg">
            Pose & Meme It!
          </h1>
          <p className="text-white text-base md:text-lg lg:text-xl">
            Strike a pose, match a meme, and have fun!
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 max-w-7xl mx-auto">
            {error}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 mb-6 md:mb-8 max-w-7xl mx-auto">
          {/* Left Column - Camera */}
          <div className="space-y-4">
            <CameraView
              videoRef={videoRef}
              canvasRef={canvasRef}
              isActive={isActive}
              showOverlay={false}
            />
            <div className="flex gap-3 md:gap-4">
              {!isActive ? (
                <button
                  onClick={handleStartCamera}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 md:py-3 px-4 md:px-6 rounded-lg transition-colors duration-200 shadow-lg text-sm md:text-base"
                >
                  📷 Start Camera
                </button>
              ) : (
                <button
                  onClick={stopCamera}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 md:py-3 px-4 md:px-6 rounded-lg transition-colors duration-200 shadow-lg text-sm md:text-base"
                >
                  ⏹ Stop Camera
                </button>
              )}
            </div>
            <PoseInstructions />
          </div>

          {/* Right Column - Detection Results */}
          <div className="space-y-4">
            <DetectedMemeDisplay
              detectedMeme={detectedMeme}
              currentPose={currentPose}
              poseConfidence={poseConfidence}
            />

            {/* Custom Meme Form - Moved here with spacing */}
            <CustomMemeForm
              customMemeName={customMemeName}
              setCustomMemeName={setCustomMemeName}
              customMemeUrl={customMemeUrl}
              setCustomMemeUrl={setCustomMemeUrl}
              onAdd={addCustomMeme}
            />
          </div>
        </div>

        {/* Available Memes Grid */}
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6 text-center">
            Available Memes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 pb-8">
            {memes.map((meme) => (
              <MemeCard key={meme.id} meme={meme} onDelete={deleteMeme} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemePoseDetector;
