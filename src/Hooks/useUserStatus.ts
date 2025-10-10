import { setIsOnline } from "@/Redux/isOnlineSlice";
import { getUser, getUserStatus } from "@/Redux/UserSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import echo from "@/echo";
import axiosInstance from "@/Api/axiosInstance";

export function useUserStatus() {
  const disp = useDispatch();

  useEffect(() => {
    disp(getUser());
    disp(setIsOnline(navigator.onLine));
    const handleOnline = () => {
      disp(setIsOnline(true));
    };
    const handleOffline = () => {
      disp(setIsOnline(false));
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [disp]);
}
