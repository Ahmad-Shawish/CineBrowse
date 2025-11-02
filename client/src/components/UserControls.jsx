import React, { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Link } from "react-router";

const UserControls = () => {
  const { user, logout } = useContext(AuthContext);
  //   const user = true;
  return (
    <div
      className="absolute top-full right-0 bg-gray-800 py-4 px-8 rounded-xl shadow-lg z-10 flex flex-col gap-3"
      //   onMouseEnter={() => setIsOpen(true)}
      // onMouseLeave={() => setIsOpen(false)}
    >
      {user ? (
        <>
          <p className="text-sm">{user.username}</p>
          <hr />
          <p>
            <button
              onClick={logout}
              className="hover:text-orange-400 text-sm cursor-pointer"
            >
              Logout
            </button>
          </p>
        </>
      ) : (
        <>
          {/* <span className="text-sm text-nowrap">Not Signed In Yet</span> */}
          {/* <hr /> */}
          <Link
            to={"/auth"}
            className="hover:text-orange-400 text-sm cursor-pointer text-nowrap"
          >
            Sign in / Register
          </Link>

          {/* <hr /> */}
          {/* <Link
            to={"/register"}
            className="hover:text-orange-400 text-sm cursor-pointer"
          >
            Register
          </Link> */}
        </>
      )}
    </div>
  );
};

export default UserControls;
