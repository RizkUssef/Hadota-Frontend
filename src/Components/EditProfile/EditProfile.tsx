import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import * as Yup from "yup";
import { ErrorMessage } from "formik";
import { IoCamera } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUser } from "../../Redux/UserSlice";

export default function EditProfile() {
  const disp = useDispatch();
  useEffect(() => {
    disp(getUser());
  }, [disp]);
  const { profile, loading, error } = useSelector((state) => state.user);
  // console.log("====================================");
  // console.log(`pro ${profile.data[0]}`);
  // console.log(`pro ${loading}`);
  // console.log(`pro ${error}`);
  // console.log("====================================");


  const fields = [
    { name: "user_name", type: "text", label: "User Name",placeholder:`${profile.data[0].userName}` },
  ];

  const links = [];

  const validationSchema = Yup.object({
    user_name: Yup.string().required("user name is required"),
    avatar_url: Yup.mixed()
      .required("A file is required")
      .test(
        "fileSize",
        "File is too large",
        (value) => value && value.size <= 1024 * 1024 * 9
      )
      .test(
        "fileType",
        "Unsupported File Format",
        (value) => value && ["image/jpeg", "image/png"].includes(value.type)
      ),
  });

  const { formik } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "userupdate",
    formMethod:"post",
    extraInitialValues: {
    avatar_url: null, // ✅ passed externally
  },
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
          formLabel={""}
          formEnc={"multipart/form-data"}
          links={links}
        >
          <div className="mb-5 relative w-fit justify-self-center">
            <label
              className="font-main text-2xl text-submit-bg dark:text-dark-main-icon capitalize absolute bottom-0 right-0 cursor-pointer"
              htmlFor="avatar_url"
            >
              <IoCamera />
            </label>
            <input
              id="avatar_url"
              name="avatar_url"
              type="file"
              accept="image/*"
              className="hidden"
              onBlur={formik.handleBlur}
              onChange={(e) => {
                if (e.currentTarget.files && e.currentTarget.files[0]) {
                  formik.setFieldValue("avatar_url", e.currentTarget.files[0]);
                  console.log("====================================");
                  console.log(formik.values.avatar_url);
                  console.log("====================================");
                }
              }}
            />
            <ErrorMessage
              name="avatar_url"
              component="div"
              className="error_msg"
            />
            <img
              className="w-24 h-24 place-self-center rounded-full object-cover"
              src={`http://127.0.0.1:8000/storage/${profile.data[0].avatarUrl}`}
              alt="profile"
            />
          </div>
        </DynamicForm>
      </div>
    </>
  );
}
