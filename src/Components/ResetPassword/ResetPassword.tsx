import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { useDynamicForm } from "../../Hooks/useDynamicForm";

export default function ResetPassword(){
        const fields = [
        // { name: "email", type: "email" },
        {name : "Old Password" , type:"password"},
        {name : "New Password" , type:"password"},
        {name : "New Password Confirmation" , type:"password"}
      ];
    
      const links = [

      ];
    
      const validationSchema = Yup.object({
        // email: Yup.string().email("Invalid email").required("Email is required"),
        old_password: Yup.string().required("old password is required").min(8,"password must be more than 8 char"),
        new_password: Yup.string().required("new password is required").min(8,"password must be more than 8 char"),
        new_password_confirmation: Yup.string().required("new password confirmation is required").min(8,"password must be more than 8 char"),
      });
    
      const { formik, submitResult } = useDynamicForm({
        fields,
        validationSchema,
        apiEndpoint: "http://localhost:8000/api/contact",
      });
    
      return (
        <>
          <DynamicForm formik={formik} fields={fields} submitResult={submitResult} formLabel={"Reset Password"} links={links} />
        </>
      );
}