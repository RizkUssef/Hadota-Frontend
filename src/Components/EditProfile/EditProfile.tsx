import { Link } from "react-router-dom";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import * as Yup from "yup";
import { ErrorMessage } from "formik";
import profile from "../../assets/chat1.png";
import { IoCamera } from "react-icons/io5";

export default function EditProfile() {
  const fields = [
    { name: "user_name", type: "text", label: "User Name" },
    { name: "description", type: "text" },
  ];

  const links = [];

  const validationSchema = Yup.object({
    user_name: Yup.string().required("user name is required"),
    description: Yup.string().required("description is required"),
    user_image: Yup.mixed()
      .required("A file is required")
      .test(
        "fileSize",
        "File is too large",
        (value) => (value ? value.size <= 1024 * 1024 * 2 : false) // 2MB limit
      )
      .test("fileType", "Unsupported File Format", (value) =>
        value ? ["image/jpeg", "image/png"].includes(value.type) : false
      ),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://localhost:8000/api/contact",
  });

  return (
    <>
      <div className="w-full flex flex-col min-h-full items-start justify-start">
        <div className="w-3/4 mx-auto dark:text-dark-main-icon text-dark-bg text-4xl font-bold font-main flex justify-between">
          <h1 className="">Edit Profile</h1>
        </div>
        <DynamicForm
          formik={formik}
          fields={fields}
          submitResult={submitResult}
          formLabel={""}
          links={links}
        >
          <div className="mb-5 relative w-fit justify-self-center">
            <label
              className="font-main text-2xl text-submit-bg dark:text-dark-main-icon capitalize absolute bottom-0 right-0 cursor-pointer"
              htmlFor="user_image"
            >
              <IoCamera />
            </label>
            <input
              id="user_image"
              name="user_image"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                formik.setFieldValue("user_image", e.currentTarget.files[0])
              }
            />
            <ErrorMessage
              name="user_image"
              component="div"
              className="error_msg"
            />
          <img
            className="w-24 place-self-center rounded-full"
            src={profile}
            alt="profile"
            />
            </div>
        </DynamicForm>
      </div>
    </>
  );
}
