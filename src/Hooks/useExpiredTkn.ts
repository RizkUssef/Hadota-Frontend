import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setIsExpired, setTkn } from "../Redux/TknSlice";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

export function useExpiredTkn() {
  const disp = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    const tkn = localStorage.getItem("tkn");
    if (tkn) {
      const decodedToken = jwtDecode(tkn);
      const currentTime = Date.now() / 1000;
      if (decodedToken.exp && decodedToken.exp > currentTime) {
        disp(setIsExpired(false));
        return;
      } else {
        disp(setIsExpired(true));
        localStorage.removeItem("tkn");
        disp(setTkn(""));
        navigate("/");
      }
    } else {
      disp(setIsExpired(true));
      disp(setTkn(""));
      navigate("/");
    }
  }, []);
}
