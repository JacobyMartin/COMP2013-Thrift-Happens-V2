import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import type { AuthToken } from "../types/authTypes";

// Expose the identity stored in the login cookie and a logout handler.
export default function useAuth() {
  const navigate = useNavigate();
  // Use the same cookie name as the login form.
  const token = Cookies.get("jwt-authentication");
  // Return null when the cookie is missing or its contents cannot be decoded.
  const getCurrentUser = (): AuthToken | null => {
    if (!token) {
      return null;
    }

    try {
      // Decoding reads the payload; it does not verify the signature or expiry.
      // Protected backend routes must validate the token before granting access.
      const decodedToken = jwtDecode<AuthToken>(token);
      return decodedToken;
    } catch {
      return null;
    }
  };
  const currentUser = getCurrentUser();
  // This UI flag currently means a decodable token is present.
  const isAuthenticated = currentUser != null;

  const handleLogout = () => {
    // Remove the saved token and replace the current browser history entry.
    Cookies.remove("jwt-authentication");
    navigate("/login", { replace: true });
  };

  // Components can read the user, check the UI flag, or trigger logout.
  return { currentUser, isAuthenticated, handleLogout };
}
