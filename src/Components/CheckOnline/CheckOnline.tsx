import echo from "@/echo";
import { useUserStatus } from "@/Hooks/useUserStatus";
import { log } from "console";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";

const CheckOnline = () => {
  // const disp =useDispatch()
  useUserStatus();
  const { isOnline } = useSelector((state) => state?.isOnline);
  useEffect(()=>{
    if (!isOnline) {
      
      echo.channel("user-status").listen("UserStatus",(e)=>{
        // console.log("-----");
        console.log(e);
      });
      // return () => {
      //   echo.leaveChannel("user-status");
      // };
      toast.error("You're offline now, check your internet connection!", {
        description: "You can't send or receive any messages right now!",
      });
    }
  },[isOnline])

  return null;
};

export default CheckOnline;
