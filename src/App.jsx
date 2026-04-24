import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import ArticleListPage from "./pages/ArticleListPage"; // The full list
import ArticlePage from "./pages/ArticlePage"; // The individual view

const routes = [
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "article",
        element: <ArticleListPage />, // This shows your editing experience + list
      },
      {
        path: "article/:name",
        element: <ArticlePage />, // This shows the dynamic content
      },
    ],
  },
];

const router = createBrowserRouter(routes);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
