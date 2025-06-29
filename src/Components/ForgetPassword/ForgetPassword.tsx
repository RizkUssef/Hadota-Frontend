import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";

export default function ForgetPassword() {
    const fields = [
    { name: "email", type: "email" },
  ];

  const links = [
    {name:"resend email?" ,path:"/"},
  ];

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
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