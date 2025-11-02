import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import People from "../../components/People";
import Card from "../../components/Card";
import { AuthContext } from "../../context/authContext";

const DetailsTV = () => {
  const { user } = useContext(AuthContext);

  //TODO: spereate season and episodes
  //TODO: include episode run time if available

  const { TVid } = useParams();
  // console.log(params);

  const [details, setDetails] = useState();
  const [cast, setCast] = useState([]);
  const [similarTV, setSimilarTV] = useState([]);

  const [isInList, setIsInList] = useState();

  useEffect(() => {
    const fetchTVDetails = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/tv/${TVid}?language=en-US`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setDetails(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTVDetails();

    const fetchTVCast = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/tv/${TVid}/credits?language=en-US`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setCast(response.data.cast);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTVCast();

    const fetchSimilarTV = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/tv/${TVid}/similar?language=en-US&page=1`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );
        console.log(response);
        setSimilarTV(response.data.results);
      } catch (error) {
        console.error(error);
      }
    };

    fetchSimilarTV();

    const checkIsInList = async () => {
      try {
        const response = await axios.post(`/api/list/check`, {
          tmdbId: TVid,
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
  }, [TVid]);

  // const checkFav = () => {
  //   if (user) {
  //     return user.savedLists.find((tv) => tv.tmdbId === details.id);
  //   }
  //   return false;
  // };

  const [msg, setMsg] = useState();
  const [err, setErr] = useState();

  const addToFav = async () => {
    if (user) {
      try {
        const res = await axios.post("/api/list/add", {
          tmdbId: details.id,
          title: details.name,
          poster_path: details.poster_path,
          media_type: "tv",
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
                {details.name}
              </h1>
              <p className="mb-6 max-md:text-sm">{details.overview}</p>
              <div className="flex gap-4 text-sm flex-wrap">
                <p>📅{details.first_air_date}</p>
                <p>⭐{details.vote_average}</p>
                <p>⏲️Number of Seasons: {details.number_of_seasons}</p>
                <p>⏲️Number of Episodes: {details.number_of_episodes}</p>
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

        {/* Similar TV */}
        <div>
          <h2 className="mb-3 text-2xl font-bold">Similar TV Shows</h2>
          {similarTV.length > 0 ? (
            <div className="flex justify-around gap-3 overflow-y-hidden overflow-x-scroll [&::-webkit-scrollbar]:h-0.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-[10px] [&::-webkit-scrollbar-thumb]:bg-orange-400">
              {similarTV.map((TV) => (
                <div className="shrink-0 grow-0" key={TV.id}>
                  <Card TV={TV} />
                </div>
              ))}
            </div>
          ) : (
            <p>No similar TV shows found</p>
          )}
        </div>
      </div>
    )
  );
};

export default DetailsTV;
