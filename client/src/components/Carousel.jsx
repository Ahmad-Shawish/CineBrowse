import React, { useState } from "react";
import { useNavigate } from "react-router";

const Carousel = ({ movies: moviesO, TV }) => {
  const data = moviesO || TV; //moviesO; //.slice(0, 5);
  //   console.log("trimed movies", movies);

  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const handleNext = () => {
    setIndex((index + 1) % data.length);
  };

  const handlePrev = () => {
    setIndex((index - 1 + data.length) % data.length);
  };

  console.log(index);
  return (
    <div className="relative">
      <div className="flex overflow-hidden">
        {data.map((item) => (
          <div
            key={item.id}
            className="transistion duration-500 ease-in-out w-full relative h-[500px] shrink-0 grow-0 flex items-center justify-around hover:text-orange-400"
            style={{ translate: `${-100 * index}%` }}
          >
            <img
              src={`https://image.tmdb.org/t/p/original/${item.backdrop_path}`}
              alt=""
              // className={`translate-[${-100 * index}%]`}
              className="w-full h-full object-fill absolute top-0 left-0 -z-20"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 -z-10" />

            <div className="w-1/3 flex flex-col gap-2">
              <p
                className="text-7xl font-semibold cursor-pointer"
                onClick={() =>
                  navigate(`/${moviesO ? "movies" : "tv"}/${item.id}`)
                }
              >
                {item.title || item.name}
              </p>
              <p className="text-white">{item.overview}</p>
              <div className="flex gap-4 items-center">
                <span className="text-white">{item.vote_average} ⭐</span>
                <span className="text-white">
                  {item.release_date || item.first_air_date}
                </span>
              </div>
            </div>
            <div className="w-[300px] ">
              <img
                src={`https://image.tmdb.org/t/p/w500/${item.poster_path}`}
                alt=""
              />
            </div>
          </div>
        ))}
      </div>

      <svg
        className="absolute left-[1%] top-1/2 hover:fill-orange-400 cursor-pointer transition duration-300 ease-in-out"
        onClick={handlePrev}
        xmlns="http://www.w3.org/2000/svg"
        height="24px"
        viewBox="0 -960 960 960"
        width="24px"
        fill="#e3e3e3"
      >
        <path d="M400-80 0-480l400-400 71 71-329 329 329 329-71 71Z" />
      </svg>
      <svg
        className="absolute right-[1%] top-1/2 hover:fill-orange-400 cursor-pointer transitio duration-300 ease-in-out"
        onClick={handleNext}
        xmlns="http://www.w3.org/2000/svg"
        height="24px"
        viewBox="0 -960 960 960"
        width="24px"
        fill="#e3e3e3"
      >
        <path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" />
      </svg>
    </div>
  );
};

export default Carousel;
