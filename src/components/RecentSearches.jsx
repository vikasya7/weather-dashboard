import React from 'react'

const RecentSearches = ({ recent, onSearch }) => {
  if (!recent.length) return null;

  return (
    <div className="mt-6">
      <p className="text-sm text-gray-500 mb-2">Recent Searches</p>
      <div className="flex flex-wrap gap-2">
        {recent.map((city, index) => (
          <button
            key={index}
            onClick={() => onSearch(city)}
            className="px-3 py-1 bg-gray-200 rounded-full text-sm hover:bg-gray-300 transition"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;