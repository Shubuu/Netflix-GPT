import Browse from "./Browse"; 
import Login from "./Login";
// import Header from "./Header";
import {createBrowserRouter,} from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";


const Body = () => {
  const dispatch = useDispatch();
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/browse",
      element: <Browse />,
    },
  ]);
 useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (user) {
      const { uid, email, displayName } = user;

      dispatch(addUser({ uid, email, displayName }));
    } else {
      dispatch(removeUser());
    }
  });

  return () => unsubscribe();
}, [dispatch]);

  return (
    <div>
      <RouterProvider router={appRouter}/> 
    </div>
  );
};

export default Body;
