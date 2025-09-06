import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import ForgetPassword from "./pages/ForgetPassword";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import VerifyCode from "./pages/VerifyCode"; 
import RegisterPage from "./pages/RegisterPage";
import StudentForm from "./pages/StudentForm";  
import CompanyForm from "./pages/CompanyForm";  

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ أول صفحة تظهر عند الدخول */}
        <Route path="/" element={<RegisterPage />} />

        {/* بقية الصفحات */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        
         {/* صفحات التسجيل */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student-form" element={<StudentForm />} />   
        <Route path="/company-form" element={<CompanyForm />} /> 

      </Routes>
    </Router>
  );
}

export default App;
