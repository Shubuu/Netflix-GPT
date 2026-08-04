import React, { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import userAvatar from "../assets/user.png";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleGptSearchView } from "../utils/gptSlice";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
// import 


 
const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
const currentUser = useSelector((store) => store.user);

// const user = useSelector((store) => store.user);

const handleSignOut = () => {
  signOut(auth)
    .then(() => {
      navigate("/");
    })
    .catch((error) => {
      console.error(error);
    });
};

//  const dispatch = useDispatch();

const handleGptSearchClick = () => {
  dispatch(toggleGptSearchView());
};

const handleLanguageChange = (a) => {
  console.log(a.target.value);
};

return (
<div className="header">
      {/* Netflix Logo */}
<img
  className="logo"
  src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
  alt="Netflix Logo"
/>
 <select 
 className="p-2 m-2 bg-gray-900 text-white"
 onChange={handleLanguageChange}
 >
   {SUPPORTED_LANGUAGES.map((lang) => (
     <option key ={lang.identifier} value= {lang.identifier}>
      {lang.name}
      </option>

   ))}
 </select>

      {/* User Profile */}
  <div
    className="flex items-center gap-3 absolute top-5 right-10"
    onClick={() => setShowMenu(!showMenu)}
    >
  <button
   onClick={handleGptSearchClick}
   className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg mr-4 font-medium"
  >    
  GPT Search
</button>
    <img
      src={userAvatar}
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


// import React from "react";

// const Header = () => {
//   return (
//     <div style={{ background: "blue", color: "white",}}>
//       <h1>GPT Search</h1>
//       <button>GPT Search</button>
//     </div>
//   );
// };

// export default Header;