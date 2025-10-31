import * as Yup from "yup";

export const dashboardValidationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required"),
  subtitle: Yup.string()
    .required("Subtitle is required"),
  createdDate: Yup.date()
    .required("Created date is required")
    .typeError("Invalid date format"),
});
