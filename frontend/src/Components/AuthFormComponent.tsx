import { useNavigate } from "react-router-dom";
import type { AuthFormComponentProps } from "../types/authTypes";

export default function AuthFormComponent({
  formData,
  handleOnChange,
  handleOnSubmit,
  currentPage,
  nextPage,
  postResponse,
  loading,
}: AuthFormComponentProps) {
  const navigate = useNavigate();
  return (
    <div>
      <h1>{currentPage}</h1>
      <form onSubmit={handleOnSubmit}>
        <label htmlFor="username">Username: </label>
        <input
          type="text"
          name="username"
          id="username"
          onChange={handleOnChange}
          value={formData.username}
        />
        <br />
        <label htmlFor="password">Password: </label>
        <input
          type="password"
          name="password"
          id="password"
          onChange={handleOnChange}
          value={formData.password}
        />
        <button disabled={loading}>
          {loading ? "Please wait..." : "Submit"}
        </button>
      </form>
      {postResponse && <p>{postResponse}</p>}
      <button onClick={() => navigate(`/${nextPage}`)}>
        {nextPage === "login" ? "Go to Login Page" : "Go to Register Page"}
      </button>
    </div>
  );
}
