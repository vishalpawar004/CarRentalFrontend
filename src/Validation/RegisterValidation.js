import * as yup from "yup";

export const RegisterValidationRule = yup.object().shape({
  username: yup
    .string()
    .required("Username is required")
    .min(4, "Username must be at least 4 characters")
    .max(30, "Username must not exceed 30 characters")
    .matches(/^\S+$/, "Username must not contain spaces"),

//   password: yup
//     .string()
//     .required("Password is required")
//     .min(8, "Password must be at least 8 characters")
//     .matches(/[A-Za-z]/, "Password must contain at least one letter")
//     .matches(/[0-9]/, "Password must contain at least one number")
//     .matches(
//       /[@$!%*?&]/,
//       "Password must contain at least one special character"
//     ),
});
