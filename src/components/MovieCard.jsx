import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded shadow overflow-hidden hover:scale-105 transition-transform">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/200x300?text=No+Image"
        }
        alt={movie.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-2">
        <h2 className="text-lg font-semibold">{movie.title}</h2>
        <p className="text-sm text-gray-600">{movie.release_date}</p>
        <p className="text-sm mt-1 line-clamp-3">{movie.overview}</p>
      </div>
    </div>
  );
};

export default MovieCard;
