import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";

export default function ForgetPassword() {
    const fields = [
    { name: "email", type: "email" },
    // {name : "password" , type:"password"}
  ];

  const links = [
    {name:"resend email?" ,path:"/"},
    // {name:"Forget Password?" ,path:"/"}
  ];

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    // password: Yup.string().required("password is required").min(8,"password must be more than 8 char"),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://localhost:8000/api/contact",
  });

  return (
    <>
      <DynamicForm formik={formik} fields={fields} submitResult={submitResult} formLabel={"Forget Password"} links={links} />
    </>
  );
}