import React from "react";
import { useNavigate } from "react-router";

const Card = ({ movie, TV }) => {
  const navigate = useNavigate();

  const data = movie || TV;

  const handleClick = () => {
    navigate(`/${movie ? "movies" : "tv"}/${data.id || data.tmdbId}`);
  };

  return (
    data && (
      <div
        className="relative w-64 h-[350px] flex flex-col justify-end hover:text-orange-400 hover:scale-105 transition duration-300 linear cursor-pointer shrink-0 grow-0"
        onClick={handleClick}
      >
        <img
          className="absolute top-0 left-0 w-full h-full object-cover -z-20"
          src={`https://image.tmdb.org/t/p/w500/${data.poster_path}`}
          alt=""
        />

        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black opacity-50 -z-10" />

        <div className="absolute top-2 left-2 flex items-center gap-1">
          {movie ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="20px"
              viewBox="0 -960 960 960"
              width="20px"
              // fill="#e3e3e3"
              className="fill-orange-400"
            >
              <path d="m160-800 80 160h120l-80-160h80l80 160h120l-80-160h80l80 160h120l-80-160h120q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800Zm0 240v320h640v-320H160Zm0 0v320-320Z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="20px"
              viewBox="0 -960 960 960"
              width="20px"
              // fill="#e3e3e3"
              className="fill-orange-400"
            >
              <path d="m380-340 280-180-280-180v360Zm-60 220v-80H160q-33 0-56.5-23.5T80-280v-480q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v480q0 33-23.5 56.5T800-200H640v80H320ZM160-280h640v-480H160v480Zm0 0v-480 480Z" />
            </svg>
          )}
        </div>

        <div className="p-4 flex flex-col gap-1">
          <p className="text-lg font-bold">{data.title || data.name}</p>
          <p className="text-xs text-white">
            {data.release_date || data.first_air_date}
          </p>
        </div>
      </div>
    )
  );
};

export default Card;
