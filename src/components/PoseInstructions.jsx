const PoseInstructions = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <h3 className="font-bold text-base md:text-lg mb-3">How to Use:</h3>
      <ol className="list-decimal list-inside space-y-2 text-xs md:text-sm">
        <li>Click "Start Camera" and allow camera permissions</li>
        <li>
          Try these poses:
          <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
            <li>
              <strong>Roll Safe:</strong> Bring your hand close to your
              ear/temple
            </li>
            <li>
              <strong>Shocked:</strong> Put both hands behind your head with
              mouth wide open
            </li>
            <li>
              <strong>Ashamed:</strong> Look to your left with closed eyes (arms
              down)
            </li>
          </ul>
        </li>
        <li>When your pose matches, the meme appears on the right</li>
        <li>Add your own custom memes with image URLs</li>
      </ol>
      <p className="mt-4 text-sm">
        Tip: Stand back so your full upper body is visible for best detection
        results! Make sure your pose is clear and held for a moment.
      </p>
    </div>
  );
};

export default PoseInstructions;
