import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import { Link } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { MdGroupAdd } from "react-icons/md";

export default function NewChat() {
  const fields = [
    { name: "User Name", type: "text" },
    // {name : "password" , type:"password"}
  ];

  const links = [];

  const validationSchema = Yup.object({
    user_name: Yup.string().required("user name is required"),
    // password: Yup.string().required("password is required").min(8,"password must be more than 8 char"),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://localhost:8000/api/contact",
  });

  return (
    <>
      <div className="w-full flex flex-col min-h-screen items-start justify-start gap-16 mt-10">
        <div className="w-3/4 mx-auto dark:text-dark-main-icon text-dark-bg text-4xl font-bold font-main flex justify-between">
          <h1 className="">New Chat</h1>
          <Link to={"/hadota/new group"}>
            {/* <FaUserPlus /> */}
            <MdGroupAdd />
          </Link>
        </div>
        <DynamicForm
          formik={formik}
          fields={fields}
          submitResult={submitResult}
          formLabel={""}
          links={links}
        />
      </div>
    </>
  );
}
