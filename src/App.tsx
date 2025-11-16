import React from "react";
import { RouterProvider } from "react-router-dom";
import "@mantine/core/styles.css";
import { router } from "./router";

const App: React.FC = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default App;
