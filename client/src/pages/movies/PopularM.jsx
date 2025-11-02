import axios from "axios";
import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Card from "../../components/Card";

const PopularM = () => {
  const [popularMovies, setPopularMovies] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const fetchPopularMovies = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: import.meta.env.VITE_TMDB_TOKEN,
          },
        }
      );
      console.log(response);
      setPopularMovies((prev) => [...prev, ...response.data.results]);

      const nextPage = page + 1;
      if (nextPage > response.data.total_pages) {
        setHasMore(false);
      } else {
        setPage(nextPage);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPopularMovies();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-4xl text-orange-400 font-bold mb-6">
        Popular Movies
      </h1>

      <div>
        <InfiniteScroll
          dataLength={popularMovies.length}
          next={fetchPopularMovies}
          hasMore={hasMore}
          loader={<div>Loading...</div>}
          endMessage={<div>No more data</div>}
        >
          <div className="flex gap-6 flex-wrap justify-center">
            {popularMovies.map((item, index) => (
              <Card key={index} movie={item} />
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default PopularM;
