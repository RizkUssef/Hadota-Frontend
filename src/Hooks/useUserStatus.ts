import { setIsOnline } from "@/Redux/isOnlineSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export function useUserStatus() {
  const disp = useDispatch();
  useEffect(() => {
    disp(setIsOnline(navigator.onLine));
    const handleOnline = () => disp(setIsOnline(true));
    const handleOffline = () => disp(setIsOnline(false));

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [disp]);
}
