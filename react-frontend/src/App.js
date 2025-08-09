import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import ForgetPassword from "./pages/ForgetPassword";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import VerifyCode from "./pages/VerifyCode"; // ✅ استدعاء صفحة الكود

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ أول صفحة تظهر عند الدخول */}
        <Route path="/" element={<VerifyCode />} />

        {/* بقية الصفحات */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-code" element={<VerifyCode />} />
      </Routes>
    </Router>
  );
}

export default App;
