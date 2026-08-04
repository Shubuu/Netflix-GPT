import React, { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import userAvatar from "../assets/user.png";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleGptSearchView } from "../utils/gptSlice";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
import { changeLanguage } from "../utils/configSlice";

const Header = () => {
  const [showMenu, setShowMenu] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const showGptSearch = useSelector(
    (store) => store.gpt.showGptSearch
  );

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (e) => {
    console.log(e.target.value);
    // Later:
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <div className="header">
      {/* Netflix Logo */}
      <img
        className="logo"
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
      />

      {/* Right Side */}
      <div className="flex items-center gap-3 absolute top-5 right-10">

        {/* Language Selector */}
    <select
      className="bg-gray-900 text-white px-3 py-2 rounded-lg"
      onChange={handleLanguageChange}
    >
      {SUPPORTED_LANGUAGES.map((lang) => (
        <option key={lang.identifier} value={lang.identifier}>
          {lang.name}
        </option>
     ))}
    </select>

        {/* GPT Search Button */}
        <button
          type="button"
          onClick={handleGptSearchClick}
          className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg font-medium"
          >
          {showGptSearch? "Homepage" : "GPT Search"}
        </button>

        {/* Profile */}
        <div
          className="flex items-center cursor-pointer relative"
          onClick={() => setShowMenu(!showMenu)}
        >
          <img
            src={userAvatar}
            alt="User"
            className="user-avatar"
          />

          <FaCaretDown className="arrow" />

          {showMenu && (
            <div className="dropdown">
              <button
                type="button"
                onClick={handleSignOut}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;