import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Card from "../../components/Card";
import axios from "axios";

const AiringToday = () => {
  const [airingTodayTV, setAiringTodayTV] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const fetchAiringTodayTV = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/tv/airing_today?language=en-US&page=${page}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: import.meta.env.VITE_TMDB_TOKEN,
          },
        }
      );
      console.log(response);
      setAiringTodayTV((prev) => [...prev, ...response.data.results]);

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
    fetchAiringTodayTV();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-4xl text-orange-400 font-bold mb-6">
        Airing Today TV Shows
      </h1>

      <div>
        <InfiniteScroll
          dataLength={airingTodayTV.length}
          next={fetchAiringTodayTV}
          hasMore={hasMore}
          loader={<div>Loading...</div>}
          endMessage={<div>No more data</div>}
        >
          <div className="flex gap-6 flex-wrap justify-center">
            {airingTodayTV.map((item, index) => (
              <Card key={index} TV={item} />
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default AiringToday;
