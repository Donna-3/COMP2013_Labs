import  FormComponent from "./FormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function RegisterPage() {
    const auth = useAuthForm("register");
    return (
        <div>
            <h2>Register</h2>
            <FormComponent {...auth} currentPage="register" nextPage="login" />
        </div>
    );
}