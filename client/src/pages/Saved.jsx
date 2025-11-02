import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authContext";
import Card from "../components/Card";
import axios from "axios";

const Saved = () => {
  const { user } = useContext(AuthContext);
  //   const user = true;

  //   const testData = [];

  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchList = async () => {
      const res = await axios.get("/api/list");
      setData(res.data.savedLists);
      console.log(res);
    };

    if (user) {
      fetchList();
    }
  }, []);

  return (
    <div className="flex flex-col justify-center items-center min-h-[calc(100vh-128px)]">
      {user ? (
        data.length > 0 ? (
          <>
            <h1 className="text-3xl font-bold mb-6">Saved Items</h1>
            <div className="flex flex-wrap justify-center gap-6">
              {data.map((item) =>
                item.media_type === "movie" ? (
                  <Card key={item.tmdbId} movie={item} />
                ) : (
                  <Card key={item.tmdbId} TV={item} />
                )
              )}
            </div>
          </>
        ) : (
          <h1 className="text-3xl font-bold">No Saved Items Yet</h1>
        )
      ) : (
        <h1 className="text-3xl font-bold">You are not logged in</h1>
      )}
    </div>
  );
};

export default Saved;
