import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";

export default function Settings(){
      const fields = [
        { name: "dark_mode", type: "checkbox" , label:"dark mode", className:" flex justify-end"},
      ];

      const links = [];
    
      const validationSchema = Yup.object({
        dark_mode:Yup.boolean()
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