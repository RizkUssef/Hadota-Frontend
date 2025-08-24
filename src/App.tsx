import "./App.css";
import { Provider } from "react-redux";
import store from "./Redux/store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Layout from "./Components/Layout/Layout";
import React from "react";
import Profile from "./Components/Profile/Profile";
import AuthLayout from "./Components/Auth/AuthLayout";
import ForgetPassword from "./Components/ForgetPassword/ForgetPassword";
import ResetPassword from "./Components/ResetPassword/ResetPassword";
import OTP from "./Components/OTP/OTP";
import NewChat from "./Components/NewChat/NewChat";
import NewGroup from "./Components/NewGroup/NewGroup";
import EditProfile from "./Components/EditProfile/EditProfile";
import Settings from "./Components/Settings/Settings";
// import { ToastContainer } from "react-toastify";
import Guard from "./Components/Guard/Guard";
import ChatContainer from "./Components/ChatContainer/ChatContainer";
import DefaltChatWindow from "./Components/DefaltChatWindow/DefaltChatWindow";
import ChatWindow from "./Components/ChatWindow/ChatWindow";
import ContactsList from "./Components/ContactsList/ContactsList";
import { Toaster } from "sonner";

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
      { path: "contacts", element: <ContactsList /> },
      { path: "settings", element: <Settings /> },
      {
        path: "chats",
        element: <ChatContainer />,
        children: [
          { index: true, element: <DefaltChatWindow /> },
          { path: "groups", element: <DefaltChatWindow /> },
          { path: "blocked", element: <DefaltChatWindow /> },
          { path: "archive", element: <DefaltChatWindow /> },
          { path: "user/:id", element: <ChatWindow /> },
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
        {/* <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={true}
          limit={1}
        /> */}
        <Toaster
          closeButton
          position="top-center"
          duration={3000}
          toastOptions={{
            classNames: {
              toast:
                "rounded-2xl shadow-lg border border-border bg-background text-foreground",
              title: "text-lg font-semibold",
              description: "text-sm text-muted-foreground",
              actionButton:
                "bg-primary text-primary-foreground px-3 py-1 rounded-lg",
              cancelButton:
                "bg-muted text-muted-foreground px-3 py-1 rounded-lg",
            },
          }}
        />
      </Provider>
    </React.Fragment>
  );
}

export default App;
