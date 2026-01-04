import * as Yup from "yup";

export const checkoutSchema = Yup.object({
    name: Yup.string().min(5).max(25).required("Please enter your name"),
    street: Yup.string().min(5).required("Please enter your street"),
    postalCode: Yup.string().min(5).max(6).required("Please enter your postal code"),
    country: Yup.string().min(5).max(20).required("Please enter your country"),
    email: Yup.string().email().required("Please enter your email")
})