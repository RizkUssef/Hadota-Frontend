import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../../Redux/ThemeSlice";

export default function Settings() {
  const fields = [
    // { name: "dark_mode", type: "checkbox" , label:"dark mode", className:" flex justify-end"},
  ];

  const links = [];

  const validationSchema = Yup.object({
    dark_mode: Yup.boolean(),
  });

  const { formik, submitResult } = useDynamicForm({
    fields,
    validationSchema,
    apiEndpoint: "http://localhost:8000/api/contact",
  });

  const theme = useSelector((state) => state.theme.theme);
  const disp = useDispatch();
  console.log(theme);
  return (
    <>
      <div className="w-full flex flex-col min-h-screen items-start justify-start gap-16 mt-10">
        <div className="w-3/4 mx-auto dark:text-dark-main-icon text-dark-bg text-4xl font-bold font-main flex justify-between">
          <h1 className="capitalize">Settings</h1>
        </div>
        <DynamicForm
          formik={formik}
          fields={fields}
          submitResult={submitResult}
          formLabel={""}
          links={links}
        >
          <label className="inline-flex items-center me-5 cursor-pointer justify-between w-full ">
            <span className="font-main text-xl capitalize">Dark Theme</span>
            <input
              onChange={(e) => {
                if (e.target.checked) {
                  disp(setTheme("dark"));
                } else {
                  disp(setTheme("light"));
                }
              }}
              type="checkbox"
              value=""
              className="sr-only peer"
            />
            <div className="relative w-11 h-6 bg-input-bg rounded-full peer peer-focus:ring-4 peer-focus:ring-input-border-alhpa dark:peer-focus:ring-input-border-alhpa dark:bg-input-border-alhpa peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-submit-bg dark:peer-checked:bg-submit-bg"></div>
          </label>
        </DynamicForm>
      </div>
    </>
  );
}
