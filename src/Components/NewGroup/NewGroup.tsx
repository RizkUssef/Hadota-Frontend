import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import { Link } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";

export default function NewGroup() {
  const fields = [
    { name: "group_name", type: "text" , label:"group name"},
    {name : "group_image" , type:"file" , as:"file", label:"group image"}
  ];

  const links = [];

  const validationSchema = Yup.object({
    group_name: Yup.string().required("group name is required"),
    group_image:Yup.mixed()
        .required("A file is required")
        .test("fileSize", "File is too large", (value) =>
          value ? value.size <= 1024 * 1024 * 2 : false // 2MB limit
        )
        .test("fileType", "Unsupported File Format", (value) =>
          value ? ["image/jpeg", "image/png"].includes(value.type) : false
        ),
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
          <h1 className="">Create Group</h1>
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
