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
import Profile from "./Components/Profile/Profile";
import AuthLayout from "./Components/Auth/AuthLayout";
import ForgetPassword from "./Components/ForgetPassword/ForgetPassword";
import ResetPassword from "./Components/ResetPassword/ResetPassword";
import OTP from "./Components/OTP/OTP";
import NewChat from "./Components/NewChat/NewChat";
import NewGroup from "./Components/NewGroup/NewGroup";
import EditProfile from "./Components/EditProfile/EditProfile";
import Settings from "./Components/Settings/Settings";
import { ToastContainer } from "react-toastify";
import Guard from "./Components/Guard/Guard";
import ChatContent from "./Components/ChatContent/ChatContent";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { path: "/", element: <Login />, index: true },
      { path: "/login", element: <Login /> },
      { path: "/sign up", element: <Register /> },
      { path: "/forget password", element: <ForgetPassword /> },
      { path: "/reset password", element: <ResetPassword /> },
      { path: "/otp", element: <OTP /> },
    ],
  },
  {
    path: "/hadota",
    element: (
      <Guard>
        <Layout />
      </Guard>
    ),
    children: [
      { path: "profile", element: <Profile /> },
      { path: "new chat", element: <NewChat /> },
      { path: "new Group", element: <NewGroup /> },
      { path: "edit profile", element: <EditProfile /> },
      { path: "settings", element: <Settings /> },
      {
        path: "chats",
        element: <Chats />,
        children: [
          { index: true, element: <ChatPage /> },
          { path: "groups", element: <ChatPage /> },
          { path: "blocked", element: <ChatPage /> },
          { path: "archive", element: <ChatPage /> },
          { path: "user/:id", element: <ChatContent /> },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <React.Fragment>
      <Provider store={store}>
        <RouterProvider router={router} />
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={true}
          limit={1}
        />
      </Provider>
    </React.Fragment>
  );
}

export default App;
