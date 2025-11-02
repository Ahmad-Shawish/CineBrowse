import React from "react";

const People = ({ people }) => {
  return (
    <div className="flex flex-col items-center grow-0 shrink-0">
      <img
        src={`https://image.tmdb.org/t/p/w500/${people.profile_path}`}
        alt=""
        className="w-24 h-24 rounded-full object-cover"
      />
      <div>
        <p className="text-sm">{people.name}</p>
        <p className="text-xs">{people.character}</p>
      </div>
    </div>
  );
};

export default People;
