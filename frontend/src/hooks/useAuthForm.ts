import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import type { ChangeEvent } from "react";
import type {
  AuthFormData,
  AuthMode,
  AuthResponse,
  AuthToken,
  UseAuthFormReturn,
} from "../types/authTypes";
import { jwtDecode } from "jwt-decode";

// Share form state and submission logic between the login and registration pages.
// The mode selects which backend endpoint receives the credentials.
export default function useAuthForm(mode: AuthMode): UseAuthFormReturn {
  // Keep the controlled input values together in one state object.
  const [formData, setFormData] = useState<AuthFormData>({
    username: "",
    password: "",
  });
  // Store feedback for the page and whether a submission is in progress.
  const [postResponse, setPostResponse] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  // Match each input's name to its state field, preserving the other field.
  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleOnSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    // Prevent a full page reload and clear feedback from the previous attempt.
    e.preventDefault();
    setLoading(true);
    setPostResponse("");

    try {
      // Axios sends the credentials as JSON to /login or /register.
      const response = await axios.post<AuthResponse>(
        `http://localhost:3000/${mode}`,
        formData,
      );
      setPostResponse(response.data.message);

      if (mode === "login") {
        if (response.data.token) {
          // Save the JWT for subsequent authentication checks.
          // Cookie expiry is measured in days, so 1 / 24 means one hour.
          // Strict SameSite limits when browsers send this cookie across sites.
          Cookies.set("jwt-authentication", response.data.token, {
            sameSite: "strict",
            expires: 1 / 24,
          });
          // Open the protected page after saving the token.
          const user = jwtDecode<AuthToken>(response.data.token);
          if (user.role === "admin") {
            navigate("/admin");
          } else {
            navigate("/shop");
          }
        } else {
          // A successful login response must include a token string.
          setPostResponse("Authentication Token Missing");
        }
      } else {
        // Clear the registration fields after the account is created.
        setFormData({
          username: "",
          password: "",
        });
      }
    } catch (error) {
      // Axios rejects unsuccessful HTTP responses, including 400 and 409.
      // Show the backend message when available, or a fallback for connection errors.
      if (axios.isAxiosError<{ message: string }>(error)) {
        setPostResponse(
          error.response?.data.message ??
            "Unable to connect. Please try again.",
        );
      } else {
        setPostResponse("Something went wrong. Please try again.");
      }
    } finally {
      // Re-enable submission after either success or failure.
      setLoading(false);
    }
  };

  // Supply the values and handlers consumed by the shared form component.
  return { formData, postResponse, loading, handleOnChange, handleOnSubmit };
}
