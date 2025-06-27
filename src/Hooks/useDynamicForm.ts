import { useFormik } from "formik";
import axios from "axios";
import { useState } from "react";

export function useDynamicForm({ fields, validationSchema, apiEndpoint }) {
  const [submitResult, setSubmitResult] = useState(null);

  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = field.defaultValue || "";
    return acc;
  }, {});

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await axios.post(apiEndpoint, values);
        setSubmitResult({ success: true, data: res.data });
        resetForm();
      } catch (err) {
        setSubmitResult({ success: false, error: err.response?.data || err.message });
      }
    },
  });

  return {
    formik,
    submitResult,
  };
}