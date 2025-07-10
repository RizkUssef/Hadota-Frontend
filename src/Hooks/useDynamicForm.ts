import { useFormik } from "formik";
import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSubmitResult } from "../Redux/SubmitResultSlice";
import { setTkn } from "../Redux/TknSlice";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../Api/axiosInstance";
import { setProfile } from "../Redux/ProfileSlice";


export function useDynamicForm({
  fields,
  validationSchema,
  apiEndpoint,
  formMethod = "post",
  extraInitialValues = {},
}) {
  const disp = useDispatch();
  const navigate = useNavigate();
  const initialValues = {
    ...fields.reduce((acc, field) => {
      acc[field.name] = field.defaultValue || "";
      return acc;
    }, {}),
    ...extraInitialValues,
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {

      const formData = new FormData();
      for (const key in values) {
        formData.append(key, values[key]);
      }

      if (formMethod == "post") {
        await axiosInstance
          .post(`http://127.0.0.1:8000/api/${apiEndpoint}`, formData)
          .then((res) => {
            if(apiEndpoint == "login"){
              disp(setSubmitResult({ success: true, data: res.data  }));
              disp(setProfile(res.data.data.user[0]));
              console.log('====================================');
              console.log(res.data.data.user[0].id);
              console.log('====================================');
              if (res.data.data.token) {
                disp(setTkn(res.data.data.token));
                localStorage.setItem("tkn", res.data.data.token);
                navigate("/hadota/chats");
              }
            }else{
              disp(setSubmitResult({ success: true, data: res.data }));
            }
            resetForm();
          })
          .catch((res) => {
            const error = res.response.data.errors || res.message;
            disp(setSubmitResult({ success: false, error: error }));
          });
      } 
      // else if (formMethod == "put") {
      //   await axiosInstance
      //     .put(apiEndpoint, formData
      //     //   {
      //     //   headers: {
      //     //     "Content-Type": "multipart/form-data",
      //     //     // "Content-Type": "application/json",
      //     //   },
      //     // }
      //   )
      //     .then((res) => {
      //       console.log([...formData.entries()]);
      //       disp(setSubmitResult({ success: true, data: res.data }));
      //       console.log("====================================");
      //       console.log(res);
      //       console.log("====================================");
      //       resetForm();
      //     })
      //     .catch((res) => {
      //       console.log("====================================");
      //       console.log(res);
      //       console.log("====================================");
      //       const error = res.response.data.errors || res.message;
      //       disp(setSubmitResult({ success: false, error: error }));
      //     });
      // }
    },
  });

  return {
    formik,
  };
}
