import React from "react";
import { FormikProvider, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";

export default function DynamicForm({
  formik,
  fields,
  submitResult,
  formLabel,
  links,
  children
}) {
  return (
    <div className="grid gap-10 place-items-center w-full">
      <FormikProvider value={formik}>
        <h2 className="dark:text-dark-main-icon text-dark-bg text-4xl font-bold font-main">
          {formLabel}
        </h2>
        <Form
          className="w-[40%] dark:bg-dark-card-bg bg-light-card-bg rounded-2xl p-10"
          onSubmit={formik.handleSubmit}
        >
          {children}
          {fields.map((field) => (
            <div key={field.name} className="mb-5">
              <label
                className="font-main text-xl capitalize"
                htmlFor={field.name}
              >
                {field.label || field.name}
              </label>
              {field.type === "file" ? (
                <input
                  name={field.name}
                  type="file"
                  accept={field.accept || "*"} // optional
                  className="all_inputs mt-2"
                  onChange={(event) => {
                    formik.setFieldValue(
                      field.name,
                      event.currentTarget.files[0]
                    );
                  }}
                />
              ) : (
                <Field
                  name={field.name}
                  type={field.type || "text"}
                  placeholder={field.placeholder || ""}
                  as={field.as || "input"}
                  className={field.className || "all_inputs mt-2"}
                />
              )}
              <ErrorMessage
                name={field.name}
                component="div"
                className="error_msg"
              />
            </div>
          ))}
          <div className="flex justify-between mb-5 font-main text-msg-text text-xs">
            {links.map((link) => (
              <Link
                key={link.name}
                className="hover:text-submit-bg"
                to={link.path}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <button
            className="cursor-pointer m-auto px-7 py-3 bg-submit-bg text-submit-text font-msg rounded-2xl grid"
            type="submit"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Submitting..." : "Submit"}
          </button>

          {submitResult && (
            <div
              style={{
                marginTop: "1rem",
                color: submitResult.success ? "green" : "red",
              }}
            >
              {submitResult.success
                ? "Form submitted successfully!"
                : `Error: ${submitResult.error}`}
            </div>
          )}
        </Form>
        {/* </div> */}
      </FormikProvider>
    </div>
  );
}
