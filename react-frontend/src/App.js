import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// استيراد الصفحات التي لا تحتاج إلى شريط جانبي
import SignInPage from "./pages/SignInPage";
import ForgetPassword from "./pages/ForgetPassword";
import VerifyCode from "./pages/VerifyCode";
import RegisterPage from "./pages/RegisterPage";
import StudentForm from "./pages/StudentForm";
import CompanyForm from "./pages/CompanyForm";
import ResetPasswordPage from "./pages/ResetPasswordPage";

// استيراد صفحات الطلاب
import { StudentLayout, StudentOpportunityPage, StudentAccountPage, StudentRequestsPage, StudentDistinguishedPage } from "./pages/Student";

function App() {
  return (
    <Router>
      <Routes>
        {/* المجموعة الأولى: صفحات لا تحتوي على شريط جانبي */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student-form" element={<StudentForm />} />
        <Route path="/company-form" element={<CompanyForm />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* 
          المجموعة الثانية: صفحات الطلاب مع شريط جانبي
        */}
        <Route element={<StudentLayout />}>
          <Route path="/" element={<StudentOpportunityPage />} />
          <Route path="/student/opportunities" element={<StudentOpportunityPage />} />
          <Route path="/student/account" element={<StudentAccountPage />} />
          <Route path="/student/requests" element={<StudentRequestsPage />} />
          <Route path="/student/distinguished" element={<StudentDistinguishedPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
