import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import Carousel from "../components/Carousel";
import { Link } from "react-router";

const TV = () => {
  const [trendingTV, setTrendingTV] = useState([]);
  const [popularTV, setPopularTV] = useState([]);
  const [topRatedTV, setTopRatedTV] = useState([]);
  const [onTheAirTV, setOnTheAirTV] = useState([]);
  const [airingTodayTV, setAiringTodayTV] = useState([]);

  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchTrendingTV = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/trending/tv/day?language=en-US",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log("TRENDING TV", response);
        setTrendingTV(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTrendingTV();

    const fetchPopularTV = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/tv/popular?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log("POPULAR TV", response);
        setPopularTV(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPopularTV();

    const fetchTopRatedTV = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/tv/top_rated?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setTopRatedTV(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTopRatedTV();

    const fetchOnTheAirTV = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/tv/on_the_air?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setOnTheAirTV(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchOnTheAirTV();

    const fetchAiringTodayTV = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/tv/airing_today?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setAiringTodayTV(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAiringTodayTV();

    const fetchGenres = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/genre/tv/list?language=en-US",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log("TV GENRES", response);
        setGenres(response.data.genres);
      } catch (error) {
        console.error(error);
      }
    };

    fetchGenres();
  }, []);
  return (
    <div className="p-8 flex flex-col gap-4">
      {/* Trending */}
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">Trending Today</h1>
        <Link to="/TV/trending" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <Carousel TV={trendingTV} />

      {/* Popular */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Popular TV</h1>
        <Link to="/TV/popular" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {popularTV.map((item) => (
          <Card key={item.id} TV={item} />
        ))}
      </div>

      {/* On The Air */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">On The Air TV</h1>
        <Link to="/TV/on-the-air" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {onTheAirTV.map((item) => (
          <Card key={item.id} TV={item} />
        ))}
      </div>

      {/* Airing Today */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Airing Today TV</h1>
        <Link to="/TV/airing-today" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {airingTodayTV.map((movie) => (
          <Card key={movie.id} TV={movie} />
        ))}
      </div>

      {/* Top Rated */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Top Rated TV</h1>
        <Link to="/TV/top-rated" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {topRatedTV.map((item) => (
          <Card key={item.id} TV={item} />
        ))}
      </div>

      {/* Genres */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Genres</h1>
      </div>
      <div className="flex justify-around gap-3 overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {genres.map((genre) => (
          <Link
            key={genre.id}
            to={`/TV/genre/${genre.id}`}
            className="text-orange-400"
            state={{ name: genre.name }}
          >
            {genre.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TV;
