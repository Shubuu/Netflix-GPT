import { useState } from "react";
import Header from "./Header";
import { useRef } from "react";
import { checkValidData } from "../utils/validate";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../utils/firebase";


const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState (true);
  const [errorMessage, setErrorMessage] = useState (null);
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

    if (!message.isEmailValid || !message.isPasswordValid) {
  return;
}

    if (!isSignInForm) {
         // Sign Up Logic
         createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
         
   // Signed in 
  .then((userCredential) => {
  const user = userCredential.user;
  console.log(user);
  navigate("/browse");
})
 .catch((error) => {
  console.log(error.code);
  console.log(error.message);
});
    } else {
        //Sign In Logic
        signInWithEmailAndPassword(
          auth,
          email.current.value,
          password.current.value
        )

       .then((userCredential) => {
  const user = userCredential.user;
  console.log(user);
  navigate("/browse");
})
.catch((error) => {
  const errorCode = error.code;
  const errorMessage = error.message;
  setErrorMessage(errorCode + "_" + errorMessage);
});
    }

};
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return(
    <div className="login">
      <Header />
      <img
          className="background"   
          src="https://assets.nflxext.com/ffe/siteui/vlv3/a565a928-abda-47bd-860a-55be00b7fefc/web/IN-en-20260615-TRIFECTA-perspective_7ffb95f0-7b86-4dfa-9920-7f5651418d65_small.jpg"
          alt="Netflix Background"
        />
        <form className="login-form">
          <h1>{isSignInForm? "Sign In" : "Sign Up"}</h1>

          {!isSignInForm && (
          <input 
          //  ref={name}
           type="text"
           placeholder="Full Name"/>
          )}

          <input
           ref={email}
           type="text"
           placeholder="Email Address"
          />
          <input
          ref={password}
          type="password"
          placeholder="Password"
          />

          <button onClick={handleButtonClick}>
      {isSignInForm ? "Sign In" : "Sign Up"}
   </button>

    {errorMessage && !errorMessage.isEmailValid && (
      <p className="error">
        Please enter a valid email address.
      </p>
)}

{errorMessage && !errorMessage.isPasswordValid && (
  <p className="error">
    Password must be at least 8 characters long and include uppercase,
    lowercase, numbers, and special characters.
  </p>
)}
   <p className="py-4" onClick = {toggleSignInForm}>{isSignInForm? "New to Netflix? Sign Up Now" : "Already registered? Sign In Now"}</p>
        </form>
      </div>

  );
};
export default Login;