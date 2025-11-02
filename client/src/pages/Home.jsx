import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import axios from "axios";
import Carousel from "../components/Carousel";
import { Link } from "react-router";

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);

  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/trending/movie/day?language=en-US",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setTrendingMovies(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTrendingMovies();

    const fetchPopularMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setPopularMovies(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPopularMovies();

    const fetchTopRatedMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setTopRatedMovies(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTopRatedMovies();

    const fetchUpcomingMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setUpcomingMovies(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUpcomingMovies();

    const fetchNowPlayingMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setNowPlayingMovies(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchNowPlayingMovies();

    const fetchGenres = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/genre/movie/list?language=en-US",
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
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
        <Link to="/movies/trending" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <Carousel movies={trendingMovies} />

      {/* Popular */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Popular Movies</h1>
        <Link to="/movies/popular" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {popularMovies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Upcoming */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Upcoming Movies</h1>
        <Link to="/movies/upcoming" className="text-orange-400 hover:scale-105">
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {upcomingMovies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Now Playing */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Now Playing Movies</h1>
        <Link
          to="/movies/now-playing"
          className="text-orange-400 hover:scale-105"
        >
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {nowPlayingMovies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Top Rated */}
      <div className="flex justify-between mt-6">
        <h1 className="text-3xl font-bold">Top Rated Movies</h1>
        <Link
          to="/movies/top-rated"
          className="text-orange-400 hover:scale-105"
        >
          See More &rarr;
        </Link>
      </div>
      <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px]  [&::-webkit-scrollbar-thumb]:bg-orange-400">
        {topRatedMovies.map((movie) => (
          <Card key={movie.id} movie={movie} />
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
            to={`/movies/genre/${genre.id}`}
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

export default Home;
