/**
 * Pose detection utility functions
 */

// Helper function to calculate distance between two points
export const calculateDistance = (point1, point2) => {
  if (!point1 || !point2) return Infinity;
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

// Helper function to check if two points are near each other
export const isNear = (point1, point2, threshold = 0.1) => {
  return calculateDistance(point1, point2) < threshold;
};

// MediaPipe Pose landmark indices
export const LANDMARKS = {
  NOSE: 0,
  LEFT_EYE: 2,
  RIGHT_EYE: 5,
  LEFT_EAR: 7,
  RIGHT_EAR: 8,
  MOUTH_LEFT: 9,
  MOUTH_RIGHT: 10,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
};

/**
 * Analyze pose and return detected meme
 */
export const analyzePose = (landmarks, memes) => {
  // Get key landmarks
  const nose = landmarks[LANDMARKS.NOSE];
  const leftEye = landmarks[LANDMARKS.LEFT_EYE];
  const rightEye = landmarks[LANDMARKS.RIGHT_EYE];
  const leftEar = landmarks[LANDMARKS.LEFT_EAR];
  const rightEar = landmarks[LANDMARKS.RIGHT_EAR];
  const mouthLeft = landmarks[LANDMARKS.MOUTH_LEFT];
  const mouthRight = landmarks[LANDMARKS.MOUTH_RIGHT];
  const leftShoulder = landmarks[LANDMARKS.LEFT_SHOULDER];
  const rightShoulder = landmarks[LANDMARKS.RIGHT_SHOULDER];
  const leftElbow = landmarks[LANDMARKS.LEFT_ELBOW];
  const rightElbow = landmarks[LANDMARKS.RIGHT_ELBOW];
  const leftWrist = landmarks[LANDMARKS.LEFT_WRIST];
  const rightWrist = landmarks[LANDMARKS.RIGHT_WRIST];

  // Check if we have minimum required landmarks
  if (!nose || !leftShoulder || !rightShoulder || !leftWrist || !rightWrist) {
    return { pose: "None", confidence: 0, meme: null };
  }

  // 1. ROLL SAFE POSE: Hand near ear
  if (leftEar && rightEar) {
    const leftWristNearLeftEar = calculateDistance(leftWrist, leftEar) < 0.25;
    const rightWristNearRightEar =
      calculateDistance(rightWrist, rightEar) < 0.25;

    if (
      (leftWristNearLeftEar && !rightWristNearRightEar) ||
      (rightWristNearRightEar && !leftWristNearLeftEar)
    ) {
      return {
        pose: "Roll Safe",
        confidence: 65,
        meme: memes.find((m) => m.pose === "roll_safe"),
      };
    }
  }

  // 2. SHOCKED POSE: Hands behind head with mouth wide open
  if (
    leftEar &&
    rightEar &&
    leftElbow &&
    rightElbow &&
    mouthLeft &&
    mouthRight
  ) {
    const leftWristBehindHead = leftWrist.y < nose.y - 0.05;
    const rightWristBehindHead = rightWrist.y < nose.y - 0.05;
    const leftElbowRaised = leftElbow.y < leftShoulder.y - 0.05;
    const rightElbowRaised = rightElbow.y < rightShoulder.y - 0.05;
    const leftWristBehindEar = Math.abs(leftWrist.x - leftEar.x) < 0.2;
    const rightWristBehindEar = Math.abs(rightWrist.x - rightEar.x) < 0.2;

    const mouthWidth = calculateDistance(mouthLeft, mouthRight);
    const eyeWidth = calculateDistance(leftEye, rightEye);
    const mouthOpen = mouthWidth > eyeWidth * 0.4;
    const mouthLower = mouthLeft && mouthLeft.y > nose.y + 0.05;

    if (
      leftWristBehindHead &&
      rightWristBehindHead &&
      leftElbowRaised &&
      rightElbowRaised &&
      leftWristBehindEar &&
      rightWristBehindEar
    ) {
      const confidence = mouthOpen || mouthLower ? 65 : 55;
      return {
        pose: "Shocked",
        confidence,
        meme: memes.find((m) => m.pose === "shocked"),
      };
    }
  }

  // 3. ASHAMED POSE: Looking left or right (head turned away)
  if (leftEye && rightEye && leftEar && rightEar) {
    // Calculate head center using eyes and ears
    const eyeCenterX = (leftEye.x + rightEye.x) / 2;
    const earCenterX = (leftEar.x + rightEar.x) / 2;
    const headCenterX = (eyeCenterX + earCenterX) / 2;

    // Calculate head width for relative threshold
    const headWidth = Math.abs(leftEar.x - rightEar.x);
    const relativeThreshold = headWidth * 0.3; // 30% of head width

    // Check if nose is significantly offset from center (looking left or right)
    const noseOffset = Math.abs(nose.x - headCenterX);
    const isLookingAway = noseOffset > relativeThreshold;

    if (isLookingAway) {
      // Calculate confidence based on how much they're looking away
      const confidenceBoost = Math.min(
        (noseOffset / relativeThreshold) * 20,
        25
      );
      const confidence = Math.round(55 + confidenceBoost);

      return {
        pose: "Ashamed",
        confidence,
        meme: memes.find((m) => m.pose === "ashamed"),
      };
    }
  }

  return { pose: "None", confidence: 0, meme: null };
};
