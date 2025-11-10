import React from "react";

const DetectedMemeDisplay = ({ detectedMeme, currentPose, poseConfidence }) => {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <h3 className="font-bold text-lg mb-2">Current Pose Detection</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Detected Pose:</span>
            <span className="font-semibold text-blue-600">{currentPose}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Confidence:</span>
            <span className="font-semibold">{poseConfidence}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${poseConfidence}%` }}
            ></div>
          </div>
        </div>
      </div>

      {detectedMeme && (
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
            <h3 className="text-white font-bold text-xl">Pose Matched!</h3>
          </div>
          <div className="p-6">
            <img
              src={detectedMeme.image}
              alt={detectedMeme.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <h4 className="font-bold text-2xl mb-2">{detectedMeme.name}</h4>
            <p className="text-gray-600">{detectedMeme.description}</p>
          </div>
        </div>
      )}

      {!detectedMeme && currentPose === "None" && (
        <div className="bg-gray-100 rounded-xl p-8 text-center">
          <div className="text-6xl mb-4">🤔</div>
          <p className="text-gray-600">No pose detected yet</p>
          <p className="text-sm text-gray-500 mt-2">Try one of the poses!</p>
        </div>
      )}
    </div>
  );
};

export default DetectedMemeDisplay;
