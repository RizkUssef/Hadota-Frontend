import { Children } from "react";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { useExpiredTkn } from "../../Hooks/useExpiredTkn";

export default function Guard({children}) {
    useExpiredTkn();
    const isExpired = useSelector((state) => state.isExpired.isExpired);
    return isExpired ? <Navigate to="/login" /> : children;

}
