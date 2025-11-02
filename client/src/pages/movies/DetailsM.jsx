import axios from "axios";
import React, { use, useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import Card from "../../components/Card";
import People from "../../components/People";
import { AuthContext } from "../../context/authContext";

const DetailsM = () => {
  const { user } = useContext(AuthContext);

  const { movieId } = useParams();
  // console.log(params);

  const [details, setDetails] = useState();
  const [cast, setCast] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);

  const [isInList, setIsInList] = useState();

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        // console.log(response);
        setDetails(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovieDetails();

    const fetchMovieCast = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        // console.log(response);
        setCast(response.data.cast);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMovieCast();

    const fetchSimilarMovies = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${movieId}/similar?language=en-US&page=1`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        // console.log(response);
        setSimilarMovies(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchSimilarMovies();

    const checkIsInList = async () => {
      try {
        const response = await axios.post(`/api/list/check`, {
          tmdbId: movieId,
        });
        console.log("API CHECK:", response);
        setIsInList(response.data.isInList);
        // console.log("IS IN LIST: ", isInList);
      } catch (error) {
        console.error(error);
      }
    };

    if (user) {
      checkIsInList();
    }
  }, [movieId]);

  // const checkFav = () => {
  //   if (user) {
  //     let check = user.savedLists.some((movie) => movie.tmdbId == details.id);
  //     console.log("CHECK", check);
  //     // console.log("USER: ", user);
  //     // console.log("DATA ID: ", details.id);
  //     return true;
  //   }
  //   return false;
  // };

  //TODO: either fix the local storage aka when hit api also update the local storage or add a new api to check if is fav or not

  const [msg, setMsg] = useState();
  const [err, setErr] = useState();

  const addToFav = async () => {
    if (user) {
      try {
        const res = await axios.post("/api/list/add", {
          tmdbId: details.id,
          title: details.title,
          poster_path: details.poster_path,
          media_type: "movie",
        });
        console.log(res);
        setMsg(res.data.message);
        setIsInList(true);
      } catch (err) {
        console.log(err);
        setErr(err);
      }
    } else {
      setErr("You need to be logged in first");
    }
  };

  const removeFromFav = async () => {
    if (user) {
      try {
        const res = await axios.post("/api/list/remove", {
          tmdbId: details.id,
        });
        setMsg(res.data.message);
        setIsInList(false);
      } catch (error) {
        setErr(error);
        console.error(error);
      }
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setMsg("");
      setErr("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [msg, err]);

  return (
    details && (
      <div className="p-8 flex flex-col gap-10">
        {/* Details */}
        <div className="relative">
          <img
            src={`https://image.tmdb.org/t/p/original/${details.backdrop_path}`}
            alt=""
            className="w-full h-full object-fill absolute top-0 left-0 -z-20"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 -z-10" />

          <div className="flex px-4 py-[7%] gap-4 max-md:flex-col max-md:items-center max-md:gap-8 max-md:px-1">
            <img
              src={`https://image.tmdb.org/t/p/w500/${details.poster_path}`}
              alt=""
              className="w-1/3 h-[500px] object-contain max-md:w-full max-md:h-[300px] shrink-0 grow-0"
            />
            <div className="w-2/3 pr-[3%] max-md:w-full max-md:pr-0 max-md:px-2">
              <h1 className="text-6xl font-bold mb-6 max-md:text-4xl max-md:mb-4">
                {details.title}
              </h1>
              <p className="mb-6 max-md:text-sm">{details.overview}</p>
              <div className="flex gap-4 text-sm">
                <p>📅{details.release_date}</p>
                <p>⭐{details.vote_average}</p>
                <p>⏲️{details.runtime} min</p>
              </div>
              {/* <p>{details.genres}</p> */}
              <div className="flex gap-2 flex-wrap my-2">
                {details.genres.map((genre) => (
                  <span className="text-sm" key={genre.id}>
                    {genre.name}
                  </span>
                ))}
              </div>
              {!isInList ? (
                <div>
                  <button
                    onClick={addToFav}
                    className="mt-2 px-2 py-1 rounded-md text-sm border text-orange-400 border-orange-400 hover:bg-orange-400 hover:text-white transition duration-300 ease-in-out cursor-pointer"
                  >
                    Add to List
                  </button>
                  {msg || err ? (
                    <p
                      className={`text-sm ${
                        msg ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {msg || err}
                    </p>
                  ) : null}
                </div>
              ) : (
                <div>
                  <button
                    onClick={removeFromFav}
                    className="mt-2 px-2 py-1 rounded-md text-sm border text-white border-white hover:bg-white hover:text-black transition duration-300 ease-in-out cursor-pointer"
                  >
                    Remove from List
                  </button>
                  {msg || err ? (
                    <p
                      className={`text-sm ${
                        msg ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {msg || err}
                    </p>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cast */}
        <div>
          <h2 className="mb-3 text-2xl font-bold">Cast</h2>
          <div className="flex gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px] [&::-webkit-scrollbar-thumb]:bg-orange-400">
            {cast.map((actor) => (
              <People key={actor.id} people={actor} />
            ))}
          </div>
        </div>

        {/* Similar Movies */}
        <div>
          <h2 className="mb-3 text-2xl font-bold">Similar Movies</h2>
          {similarMovies.length > 0 ? (
            <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px] [&::-webkit-scrollbar-thumb]:bg-orange-400">
              {similarMovies.map((movie) => (
                <div className="shrink-0 grow-0" key={movie.id}>
                  <Card movie={movie} />
                </div>
              ))}
            </div>
          ) : (
            <p>No similar movies found</p>
          )}
        </div>
      </div>
    )
  );
};

export default DetailsM;
