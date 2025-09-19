import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignInPage from "./pages/SignInPage";
import ForgetPassword from "./pages/ForgetPassword";

import VerifyCode from "./pages/VerifyCode";
import Home from "./pages/Home";
import OpportunitiesPage from "./pages/OpportunitiesPage";


import RegisterPage from "./pages/RegisterPage";
import StudentForm from "./pages/StudentForm";  
import CompanyForm from "./pages/CompanyForm";  
import ResetPasswordPage from "./pages/ResetPasswordPage";


function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ أول صفحة تظهر عند الدخول */}

        <Route path="/" element={
          <div className="app-flex-layout">
            <Home />
          </div>
        } />

        <Route path="/" element={<RegisterPage />} />


        {/* بقية الصفحات */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route path="/home" element={<Home />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
        

        
         {/* صفحات التسجيل */}
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student-form" element={<StudentForm />} />   
        <Route path="/company-form" element={<CompanyForm />} /> 


      </Routes>
    </Router>
  );
}

export default App;
