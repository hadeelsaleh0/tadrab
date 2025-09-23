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

// استيراد مكون التخطيط الرئيسي من مساره الصحيح
import Layout from "./pages/Company/Layout";

// استيراد الصفحات التي ستظهر داخل التخطيط (مع شريط جانبي)
import Home from "./pages/Home";
import OpportunitiesPage from "./pages/Company/OpportunitiesPage";
import DistinguishedPage from "./pages/Company/DistinguishedPage";
import CompanyAccountPage from "./pages/Company/CompanyAccountPage";
import TraineesPage from "./pages/Company/TraineesPage";
import RequestsPage from "./pages/Company/RequestsPage";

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
          المجموعة الثانية: صفحات تحتوي على شريط جانبي
          نستخدم مكون Layout كغلاف لهذه المسارات
        */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/requests" element={<RequestsPage />} />
          <Route path="/trainees" element={<TraineesPage />} />
          <Route path="/distinguished" element={<DistinguishedPage />} />
          <Route path="/account" element={<CompanyAccountPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
