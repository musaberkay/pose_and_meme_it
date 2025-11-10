import React from "react";

const MemeCard = ({ meme, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition-shadow">
      <div className="relative">
        <img
          src={meme.image}
          alt={meme.name}
          className="w-full h-48 object-cover rounded-lg mb-3"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/300x200?text=Image+Not+Found";
          }}
        />
        {meme.id > 3 && (
          <button
            onClick={() => onDelete(meme.id)}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors"
            title="Delete meme"
          >
            ×
          </button>
        )}
      </div>
      <h3 className="font-bold text-lg mb-1">{meme.name}</h3>
      <p className="text-sm text-gray-600 mb-2">{meme.description}</p>
    </div>
  );
};

export default MemeCard;
