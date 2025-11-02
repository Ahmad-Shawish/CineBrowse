import React, { useEffect, useState } from "react";
import Card from "../../components/Card";
import axios from "axios";

import InfiniteScroll from "react-infinite-scroll-component";

const TrendingM = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const fetchTrendingMovies = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/day?language=en-US&page=${page}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: import.meta.env.VITE_TMDB_TOKEN,
          },
        }
      );
      console.log(response);
      setTrendingMovies((prev) => [...prev, ...response.data.results]);

      // setPage((prev) => prev + 1);
      // if (page == response.data.total_pages) setHasMore(false);

      // if (pageToFetch >= response.data.total_pages) {
      //   setHasMore(false);
      // } else {
      //   setPage(pageToFetch + 1);
      // }

      const nextPage = page + 1;
      if (nextPage > response.data.total_pages) {
        setHasMore(false);
      } else {
        setPage(nextPage);
      }

      //   setPage((prev) => {
      //     const nextPage = prev + 1;
      //     if (nextPage > response.data.total_pages) {
      //       setHasMore(false); // Disable infinite scroll if there are no more pages
      //     }
      //     return nextPage;
      //   });

      // if (currentPage < response.data.total_pages) {
      //   setPage(currentPage + 1);
      // } else {
      //   setHasMore(false); // Disable infinite scroll when there are no more pages
      // }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  // const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    fetchTrendingMovies();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-4xl text-orange-400 font-bold mb-6">
        Trending Movies of the day
      </h1>

      <div>
        <InfiniteScroll
          dataLength={trendingMovies.length}
          next={fetchTrendingMovies}
          hasMore={hasMore}
          loader={<div>Loading...</div>}
          endMessage={<div>No more data</div>}
        >
          <div className="flex gap-6 flex-wrap justify-center">
            {trendingMovies.map((item, index) => (
              <Card key={index} movie={item} />
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default TrendingM;
