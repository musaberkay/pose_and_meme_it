import React from "react";

const CustomMemeForm = ({
  customMemeName,
  setCustomMemeName,
  customMemeUrl,
  setCustomMemeUrl,
  onAdd,
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <h3 className="font-bold text-lg mb-4">Add Custom Meme</h3>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Meme Name"
          value={customMemeName}
          onChange={(e) => setCustomMemeName(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <input
          type="text"
          placeholder="Image URL"
          value={customMemeUrl}
          onChange={(e) => setCustomMemeUrl(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={onAdd}
          className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all duration-200"
        >
          Add Meme
        </button>
      </div>
    </div>
  );
};

export default CustomMemeForm;
