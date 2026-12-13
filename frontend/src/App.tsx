import "./App.css";
import AdminPage from "./Components/AdminPage";
import BrowsePage from "./Components/BrowsePage";
import CustomerPage from "./Components/CustomerPage";
import HomePage from "./Components/HomePage";
import LoginPage from "./Components/LoginPage";
import NotAuthorized from "./Components/NotAuthorized";
import PageNotFound from "./Components/PageNotFound";
import PrivateRoute from "./Components/PrivateRoute";
import RegisterPage from "./Components/RegisterPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<PrivateRoute requiredRole="customer" />}>
            <Route path="/shop" element={<CustomerPage />} />
          </Route>
          <Route element={<PrivateRoute requiredRole="admin" />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
          <Route path="/not-authorized" element={<NotAuthorized />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
