import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
// import { useDispatch, useSelector } from "react-redux";

export default function Login() {

  const fields = [
    { name: "email", type: "email" },
    { name: "password", type: "password" },
  ];

  const links = [
    { name: "SignUp", path: "/sign up" },
    { name: "Forget Password?", path: "/forget password" },
  ];

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .required("password is required")
      .min(8, "password must be more than 8 char"),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://127.0.0.1:8000/api/login",
  });

  return (
    <>
      <DynamicForm
        formik={formik}
        fields={fields}
        submitResult={submitResult}
        formLabel={"Login"}
        links={links}
      />
    </>
  );
}
