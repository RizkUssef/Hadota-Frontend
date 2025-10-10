import axiosInstance from "@/Api/axiosInstance";
import { useUserStatus } from "@/Hooks/useUserStatus";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";

const CheckOnline = () => {
  useUserStatus();
  const { isOnline } = useSelector((state) => state?.isOnline);

  const updateStatus = async (status) => {
    try {
      axiosInstance
        .post(`/change-status/${status}`)
        .then((res) => {
          console.log(res);
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isOnline) {
      updateStatus("online");
      toast.success("internet connection restored!", {
        description: "You can now send and receive messages.",
      });
    } else if (isOnline === false) {
      updateStatus("offline");
      toast.error("You're offline now, check your internet connection!", {
        description: "You can't send or receive any messages right now!",
      });
    }
  }, [isOnline]);

  return null;
};

export default CheckOnline;
