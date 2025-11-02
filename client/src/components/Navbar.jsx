import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
// import { AuthContext } from "../context/authContext";
import UserControls from "./UserControls";

const Navbar = () => {
  //TODO: User related stuff
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  // const handleSearch = (e) => {
  //   // navigate(`/search`, { state: { query: searchTerm } });
  //   navigate(`/search/${searchTerm}`);
  //   // navigate(`/search?query=${searchTerm}`);
  // };

  // // const { user, login, logout } = useContext(AuthContext);
  // const user = false;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex justify-between items-center py-2 px-4 sticky top-0 z-50 backdrop-blur-md max-md:flex-wrap">
      <h1
        onClick={() => navigate("/")}
        className="text-2xl bg-gradient-to-r from-orange-600 to-orange-200 bg-clip-text text-transparent cursor-pointer font-bold"
      >
        CineBrowse
      </h1>

      <div className="flex items-center gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-1 text-orange-400 border-b border-b-orange-300 pb-1"
              : "flex items-center gap-1 border-b border-b-transparent hover:border-b hover:border-b-orange-300 transition duration-300 ease-in-out pb-1"
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#e3e3e3"
          >
            <path d="m160-800 80 160h120l-80-160h80l80 160h120l-80-160h80l80 160h120l-80-160h120q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800Zm0 240v320h640v-320H160Zm0 0v320-320Z" />
          </svg>
          Movies
        </NavLink>
        <NavLink
          to="/tv"
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-1 text-orange-400 border-b border-b-orange-300 pb-1"
              : "flex items-center gap-1 border-b border-b-transparent hover:border-b hover:border-b-orange-300 transition duration-300 ease-in-out pb-1"
          }
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="20px"
            viewBox="0 -960 960 960"
            width="20px"
            fill="#e3e3e3"
          >
            <path d="m380-340 280-180-280-180v360Zm-60 220v-80H160q-33 0-56.5-23.5T80-280v-480q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v480q0 33-23.5 56.5T800-200H640v80H320ZM160-280h640v-480H160v480Zm0 0v-480 480Z" />
          </svg>
          TV Shows
        </NavLink>
      </div>

      <div className="flex items-center gap-4 justify-between max-md:w-full">
        {/* SEARCH */}
        <div className="flex items-center border border-gray-600 rounded-full gap-3 focus-within:border-orange-400">
          <input
            type="text"
            className="px-4 py-2 bg-transparent outline-none text-sm rounded-full"
            placeholder="Search..."
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
          <Link to={searchTerm && `/search/${searchTerm}`}>
            <svg
              className="cursor-pointer hover:fill-orange-400 mr-4"
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
              // onClick={handleSearch}
            >
              <path d="M796-121 533-384q-30 26-69.96 40.5Q423.08-329 378-329q-108.16 0-183.08-75Q120-479 120-585t75-181q75-75 181.5-75t181 75Q632-691 632-584.85 632-542 618-502q-14 40-42 75l264 262-44 44ZM377-389q81.25 0 138.13-57.5Q572-504 572-585t-56.87-138.5Q458.25-781 377-781q-82.08 0-139.54 57.5Q180-666 180-585t57.46 138.5Q294.92-389 377-389Z" />
            </svg>
          </Link>
        </div>
        {/* ICONS */}
        <div className="flex items-center gap-4">
          <Link to="/saved">
            <svg
              className="hover:fill-orange-400 cursor-pointer"
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Zm80-122 200-86 200 86v-518H280v518Zm0-518h400-400Z" />
            </svg>
          </Link>

          <div
            className="relative"
            onMouseOver={() => setIsOpen(true)}
            onMouseOut={() => setIsOpen(false)}
          >
            <svg
              className="hover:fill-orange-400 cursor-pointer"
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z" />
            </svg>
            {isOpen && <UserControls />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
