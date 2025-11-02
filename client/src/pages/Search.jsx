import axios from "axios";
import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useLocation, useParams, useSearchParams } from "react-router";
import Card from "../components/Card";

const Search = () => {
  //   const location = useLocation();
  //   const searchTerm = location.state.query;
  const params = useParams();
  const searchTerm = params.query;
  //   const [params, setSearchParams] = useSearchParams();
  //   console.log(params.get("query"));
  //   const searchTerm = params.get("query");

  const [searchResult, setSearchResult] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  //   const fetchSearchResults = async () => {
  //     if (isLoading) return;
  //     setIsLoading(true);

  //     try {
  //       const response = await axios.get(
  //         `https://api.themoviedb.org/3/search/multi?query=${searchTerm}&language=en-US&page=${page}`,
  //         {
  //           headers: {
  //             Accept: "application/json",
  //             Authorization: import.meta.env.VITE_TMDB_TOKEN,
  //           },
  //         }
  //       );
  //       //   console.log("RESPONSE", response.data.results);
  //       const data = response.data.results.filter(
  //         (item) => item.media_type !== "person"
  //       );
  //       //   console.log("DATA", data);
  //       setSearchResult((prev) => [...prev, ...data]);

  //       const nextPage = page + 1;
  //       if (nextPage > response.data.total_pages) {
  //         setHasMore(false);
  //       } else {
  //         setPage(nextPage);
  //       }
  //       //   setPage((prev) => prev + 1);

  //       //   if (page == response.data.total_pages) {
  //       //     setHasMore(false);
  //       //   }
  //     } catch (error) {
  //       console.error("Error fetching search results:", error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   useEffect(() => {
  //     fetchSearchResults();
  //   }, [searchTerm]);

  console.log("PAGE", page);

  //   const reset = async () => {
  //     setSearchResult([]);
  //     setPage(1);
  //     setHasMore(true);
  //   };

  //   const reset2 = async () => {
  //     fetchSearchResults();
  //   };

  //   const callReset = async () => {
  //     await reset();
  //     //   await reset2();
  //   };

  //   useEffect(() => {
  //     window.scrollTo(0, 0);
  //     callReset();
  //     // window.location.reload();

  //     // setTimeout(() => {
  //     //   fetchSearchResults();
  //     // }, 1000);
  //     fetchSearchResults();
  //   }, [searchTerm]);

  //   useEffect(() => {
  //     fetchSearchResults();
  //   }, [page, searchTerm]);

  const fetchSearchResults = async () => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/search/multi?query=${searchTerm}&language=en-US&page=${page}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: import.meta.env.VITE_TMDB_TOKEN,
          },
        }
      );

      const data = response.data.results.filter(
        (item) => item.media_type !== "person"
      );

      setSearchResult((prev) => [...prev, ...data]);

      const nextPage = page + 1;
      if (nextPage > response.data.total_pages) {
        setHasMore(false);
      } else {
        setPage(nextPage);
      }
    } catch (error) {
      console.error("Error fetching search results:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const resetAndFetch = async () => {
      setIsLoading(true);
      setSearchResult([]);
      setPage(1);
      setHasMore(true);

      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/search/multi?query=${searchTerm}&language=en-US&page=1`,
          {
            headers: {
              Accept: "application/json",
              Authorization: import.meta.env.VITE_TMDB_TOKEN,
            },
          }
        );

        const data = response.data.results.filter(
          (item) => item.media_type !== "person"
        );
        setSearchResult(data);

        if (response.data.total_pages <= 1) {
          setHasMore(false);
        } else {
          setPage(2); // next page
        }
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (searchTerm) {
      resetAndFetch();
    }
  }, [searchTerm]);

  return (
    <div>
      <h1>Search Result for {params.query}</h1>

      <div>
        <InfiniteScroll
          dataLength={searchResult.length}
          next={fetchSearchResults}
          hasMore={hasMore}
          loader={<div>Loading...</div>}
          endMessage={<div>No more data</div>}
        >
          <div className="flex gap-6 flex-wrap justify-center">
            {searchResult.map((item, index) =>
              item.media_type === "movie" ? (
                <Card key={index} movie={item} />
              ) : (
                <Card key={index} TV={item} />
              )
            )}
          </div>
        </InfiniteScroll>
      </div>
    </div>
  );
};

export default Search;
