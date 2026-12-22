import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { Advisor } from "./components/sales/Advisor";

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Advisor />
    </>
  );
}
