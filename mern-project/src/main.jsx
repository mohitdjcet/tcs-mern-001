import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";

// import Home from "./pages/Home.jsx";
// import DashBoard from "./pages/DashBoard.jsx";
// import Settings from "./pages/Settings.jsx";

const Home = lazy(()=> import("./pages/Home.jsx"))
const DashBoard = lazy(()=> import("./pages/DashBoard.jsx"))
const Settings = lazy(()=> import("./pages/Settings.jsx"))

const router = createBrowserRouter([
  {
    path: "/",
    element: 
    <Suspense fallback={<p>Loading Page..</p>}>
      <App />
    </Suspense>,
    children: [
      { index: true, element: <Home /> },
      { path: "dashboard", element: <DashBoard /> },
      { path: "settings", element: <Settings /> }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
