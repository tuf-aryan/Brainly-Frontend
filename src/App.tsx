import { createBrowserRouter, Route, RouterProvider } from "react-router";
import Dashboard from "./pages/Dashboard";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";

function App() {
  const Approuter = createBrowserRouter([
    {
      path: "/signUp",
      element: <SignUp />,
    },
    {
      path: "/signIn",
      element: <SignIn />,
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
    },
  ]);

  return (
  <div><RouterProvider router={Approuter}></RouterProvider></div>
    
  )
}

export default App;
