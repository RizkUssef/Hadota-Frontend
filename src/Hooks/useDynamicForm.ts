import { useFormik } from "formik";
import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSubmitResult } from "../Redux/SubmitResultSlice";
import { setTkn } from "../Redux/TknSlice";
import { useNavigate } from "react-router-dom";

export function useDynamicForm({ fields, validationSchema, apiEndpoint }) {
  // const [submitResult, setSubmitResult] = useState(null);
  const disp = useDispatch();
  const navigate = useNavigate();
  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = field.defaultValue || "";
    return acc;
  }, {});

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      await axios
        .post(apiEndpoint, values)
        .then((res) => {
          // console.log("====================================");
          // console.log(res.data.data.token);
          // console.log("====================================");
          disp(setSubmitResult({ success: true, data: res.data }));
          if (res.data.data.token){
            disp(setTkn(res.data.data.token));
            localStorage.setItem("tkn",res.data.data.token);
            navigate("/hadota/chats");
          } 
            resetForm();
        })
        .catch((res) => {
          // console.log("====================================");
          // console.log(res.response.data.errors);
          // console.log("====================================");
          const error = res.response.data.errors || res.message;
          disp(setSubmitResult({success: false,error: error,}));

        });
    },
  });

  return {
    formik,
    // submitResult,
  };
}
