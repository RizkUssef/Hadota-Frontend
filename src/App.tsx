import "./App.css";
import { Provider } from "react-redux";
import store from "./Redux/store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Layout from "./Components/Layout/Layout";
import React from "react";
import Chats from "./Components/Chats/Chats";
import ChatPage from "./Components/ChatPage/ChatPage";
import ChatContent from "./Components/ChatContent/ChatContent";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "chats", element: <Chats />,children :[
        {path:"loka", element:<ChatPage/>},
        {path:"ko", element:<ChatContent/>},
      ] },
    ],
  },
]);

function App() {
  return (
    <React.Fragment>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </React.Fragment>
  );
}

export default App;
