import FormComponent from "./FormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function RegisterPage() {
  const auth = useAuthForm("register");
  return <FormComponent {...auth} currentPage="Register" nextPage="login" />;
}
