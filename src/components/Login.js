import { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validate";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const email = useRef(null);
  const password = useRef(null);

  const handleButtonClick = (e) => {
    e.preventDefault();

    const message = checkValidData(
      email.current.value,
      password.current.value
    );

    setErrorMessage(message);

    if (!message.isEmailValid || !message.isPasswordValid) return;

    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then(() => {
          navigate("/browse");
        })
        .catch((error) => {
          setErrorMessage(error.message);
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then(() => {
          navigate("/browse");
        })
        .catch((error) => {
          setErrorMessage(error.message);
        });
    }
  };

  return (
    <div className="relative w-full h-screen">

      <Header />

      <img
        className="absolute w-full h-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/a565a928-abda-47bd-860a-55be00b7fefc/web/IN-en-20260615-TRIFECTA-perspective_7ffb95f0-7b86-4dfa-9920-7f5651418d65_small.jpg"
        alt="background"
      />

      <div className="absolute inset-0 bg-black/60"></div>

      <form className="absolute bg-black/75 p-10 rounded-lg w-11/12 md:w-96 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

        <h1 className="text-white text-3xl font-bold mb-8">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 mb-4 bg-gray-700 text-white rounded outline-none"
          />
        )}

        <input
          ref={email}
          type="email"
          placeholder="Email Address"
          className="w-full p-4 mb-4 bg-gray-700 text-white rounded outline-none"
        />

        <div className="relative mb-4">
          <input
            ref={password}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full p-4 pr-12 bg-gray-700 text-white rounded outline-none"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700"
          >
            {showPassword ? (
              <FaEyeSlash size={22} />
            ) : (
              <FaEye size={22} />
            )}
          </button>
        </div>

        {errorMessage && !errorMessage.isEmailValid && (
          <p className="text-red-500 text-sm mb-2">
            Please enter a valid email.
          </p>
        )}

        {errorMessage && !errorMessage.isPasswordValid && (
          <p className="text-red-500 text-sm mb-2">
            Password should contain uppercase, lowercase,
            number and special character.
          </p>
        )}

        <button
          onClick={handleButtonClick}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded font-bold mt-3"
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p
          onClick={() => setIsSignInForm(!isSignInForm)}
          className="text-gray-300 mt-6 cursor-pointer hover:underline"
        >
          {isSignInForm
            ? "New to Netflix? Sign Up Now"
            : "Already registered? Sign In"}
        </p>

      </form>
    </div>
  );
};

export default Login;