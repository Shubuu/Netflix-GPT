import React, { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import user from "../assets/user.png";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

const handleSignOut = () => {
  signOut(auth)
    .then(() => {
      navigate("/");
    })
    .catch((error) => {
      console.error(error);
    });
};

  return (
    <div className="header">
      {/* Netflix Logo */}
      <img
        className="logo"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
      />

      {/* User Profile */}
      <div
        className="profile"
        onClick={() => setShowMenu(!showMenu)}
      >
        <img
          src={user}
          alt="User"
          className="user-avatar"
        />

        <FaCaretDown className="arrow" />

        {showMenu && (
          <div className="dropdown">
            <button onClick={handleSignOut}>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;