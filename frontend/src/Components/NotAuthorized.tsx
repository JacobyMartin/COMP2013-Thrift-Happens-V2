import { Link } from "react-router-dom";

export default function NotAuthorized() {
  return (
    <div>
      <h2 style={{ color: "red" }}>Error 403: Not Authorized</h2>
      <Link to={"/login"}>Back to Login Page</Link>
    </div>
  );
}
