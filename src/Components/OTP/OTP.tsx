import { useDynamicForm } from "../../Hooks/useDynamicForm";
import DynamicForm from "../DynamicForm/DynamicForm";
import * as Yup from "yup";

export default function OTP() {
  const fields = [
    { name: "OTP", type: "text" },
    // { name: "password", type: "password" },
  ];

  const links = [
    { name: "Resend OTP?", path: "/" },
    // { name: "Forget Password?", path: "/" },
  ];

  const validationSchema = Yup.object({
    otp: Yup.number().required("otp is required"),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://localhost:8000/api/contact",
  });

  return (
    <>
      <DynamicForm
        formik={formik}
        fields={fields}
        submitResult={submitResult}
        formLabel={"OTP"}
        links={links}
      />
    </>
  );
}
