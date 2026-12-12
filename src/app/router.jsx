import { createBrowserRouter } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import HomePage from "@/pages/HomePage";
import ResultsPage from "@/pages/ResultsPage";
import WatchPage from "@/pages/WatchPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "watch", element: <WatchPage /> },
      { path: "results", element: <ResultsPage /> },
    ],
  },
]);
