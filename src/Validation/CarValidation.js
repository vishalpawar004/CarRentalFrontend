import * as yup from "yup";

export const CarValidationRule = yup.object({
  brand: yup
    .string()
    .min(2, "Brand must be at least 2 characters")
    .max(50, "Brand is too long")
    .required("Brand is required"),

  model: yup
    .string()
    .max(50, "Model is too long")
    .required("Model is required"),

  numberPlate: yup
    .string()
    .matches(
      /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/,
      "Enter valid vehicle number (MH12AB1234)"
    )
    .required("Number plate is required"),

  seatingCapacity: yup
    .number()
    .typeError("Seating capacity must be a number")
    .min(1, "At least 1 seat required")
    .max(20, "Too many seats")
    .required("Seating capacity is required"),

  fuelType: yup
    .string()
    .oneOf(["PETROL", "DIESEL", "ELECTRIC", "CNG"])
    .required("Fuel type is required"),

  category: yup
    .string()
    .required("Category is required"),

  location: yup
    .string()
    .required("Location is required"),

  description: yup
    .string()
    .max(300, "Description too long")
    .required("Description is required"),

  pricePerDay: yup
    .number()
    .typeError("Price must be a number")
    .min(1, "Price must be greater than 0")
    .required("Price per day is required"),

  status: yup
    .string()
    .required("Status is required"),
});
