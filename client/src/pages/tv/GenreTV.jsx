import axios from "axios";
import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useLocation, useParams } from "react-router";
import Card from "../../components/Card";

const GenreTV = () => {
  const { id } = useParams();
  const location = useLocation();
  // console.log(location);

  const [TV, setTV] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [isLoading, setIsLoading] = useState(false);
  const fetchTV = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/discover/tv?language=en-US&page=${page}&with_genres=${id}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: import.meta.env.VITE_TMDB_TOKEN,
          },
        }
      );
      console.log(response);
      setTV((prev) => [...prev, ...response.data.results]);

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
    fetchTV();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-4xl text-orange-400 font-bold mb-6">
        {location.state.name} TV Series
      </h1>

      <div>
        <InfiniteScroll
          dataLength={TV.length}
          next={fetchTV}
          hasMore={hasMore}
          loader={<div>Loading...</div>}
          endMessage={<div>No more data</div>}
        >
          <div className="flex gap-6 flex-wrap justify-center">
            {TV.map((item, index) => (
              <Card key={index} TV={item} />
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default GenreTV;
