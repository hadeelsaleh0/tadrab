import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import ForgetPassword from "./pages/ForgetPassword";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import VerifyCode from "./pages/VerifyCode"; 

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ أول صفحة تظهر عند الدخول */}
        <Route path="/" element={<SignInPage/>} />

        {/* بقية الصفحات */}
        <Route path="/login" element={<VerifyCode />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-code" element={<VerifyCode />} />
      </Routes>
    </Router>
  );
}

export default App;
