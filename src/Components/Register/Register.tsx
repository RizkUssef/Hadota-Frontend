import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";

export default function Register() {
  const fields = [
    { name: "user_name", type: "text", label: "user name" },
    { name: "email", type: "email" },
    { name: "password", type: "password" },
    {
      name: "password_confirmation",
      type: "password",
      label: "password confirmation",
    },
  ];

  const links = [{ name: "Already has account login?", path: "/login" }];

  const validationSchema = Yup.object({
    user_name: Yup.string().required("user name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .required("password is required")
      .min(8, "password must be more than 8 char"),
    password_confirmation: Yup.string()
      .required("password confirmation is required")
      .min(8, "password must be more than 8 char"),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://127.0.0.1:8000/api/user",
  });

  return (
    <>
      <DynamicForm
        formik={formik}
        fields={fields}
        submitResult={submitResult}
        formLabel={"Sign Up"}
        links={links}
      />
    </>
  );
}
