import AuthFormComponent from "./AuthFormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return (
    <AuthFormComponent {...auth} currentPage="Login" nextPage="register" />
  );
}
