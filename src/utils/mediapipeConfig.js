/**
 * MediaPipe configuration and initialization
 */

export const MEDIAPIPE_CONFIG = {
  modelAssetPath:
    "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
  delegate: "GPU",
  runningMode: "VIDEO",
  numPoses: 1,
};

export const initMediaPipe = async (PoseLandmarker, FilesetResolver) => {
  try {
    console.log("Initializing MediaPipe Pose Landmarker...");

    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
    );

    const poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: MEDIAPIPE_CONFIG.modelAssetPath,
        delegate: MEDIAPIPE_CONFIG.delegate,
      },
      runningMode: MEDIAPIPE_CONFIG.runningMode,
      numPoses: MEDIAPIPE_CONFIG.numPoses,
    });

    console.log("MediaPipe initialized successfully!");
    return poseLandmarker;
  } catch (error) {
    console.error("Failed to initialize MediaPipe:", error);
    throw error;
  }
};
