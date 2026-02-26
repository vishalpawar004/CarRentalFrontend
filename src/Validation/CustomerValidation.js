import * as yup from "yup";

export const CustomerValidationRule = yup.object({

  name: yup
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(200, "Name must be at most 200 characters")
    .required("Name is required"),

  email: yup
    .string()
    .email("Enter valid email")
    .required("Email is required"),

  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
    .required("Phone is required"),

  licenseNumber: yup
    .string()
    .required("License number is required"),

  status: yup
    .string()
    .oneOf(["ACTIVE", "INACTIVE"])
    .required("Status required"),

  address: yup.object({

    houseNumber: yup
      .string()
      .required("House number required"),

    street: yup
      .string()
      .required("Street required"),

    city: yup
      .string()
      .required("City required"),

    pinCode: yup   // ⭐ FIXED (Capital C)
      .string()
      .matches(/^[0-9]{6}$/, "Pin Code must be 6 digits")
      .required("Pin Code required"),

    houseType: yup   // ⭐ ADDED
      .string()
      .required("House type required")
  })

});
