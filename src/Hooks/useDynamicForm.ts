import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { setSubmitResult } from "../Redux/SubmitResultSlice";
import { setTkn } from "../Redux/TknSlice";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../Api/axiosInstance";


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
    enableReinitialize:true,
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
              if (res.data.data.token) {
                disp(setTkn(res.data.data.token));
                localStorage.setItem("tkn", res.data.data.token);
                navigate("/hadota/chats");
              }
            }else{
              disp(setSubmitResult({ success: true, data: res.data }));
              console.log('====================================');
              console.log(res.data);
              console.log('====================================');
            }
            resetForm();
          })
          .catch((res) => {
            const error = res.response.data.errors || res.message;
            disp(setSubmitResult({ success: false, error: error }));
            console.log('====================================');
            console.log(res.message);
            console.log('====================================');
          });
      }
    },
  });

  return {
    formik,
  };
}
