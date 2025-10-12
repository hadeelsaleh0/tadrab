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

// استيراد صفحات الجامعة
import UniversityLayout from "./pages/University/UniversityLayout";
import UniversityRequestsPage from "./pages/University/UniversityRequestsPage";
import UniversityAccountPage from "./pages/University/UniversityAccountPage";
import UniversityDistinguishedPage from "./pages/University/UniversityDistinguishedPage";

// ← إضافة استيراد صفحات الشركات
import CompanyLayout from "./pages/Company/Layout";
import OpportunitiesPage from "./pages/Company/OpportunitiesPage";
import CompanyAccountPage from "./pages/Company/CompanyAccountPage";
import TraineesPage from "./pages/Company/TraineesPage";
import DistinguishedPage from "./pages/Company/DistinguishedPage";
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
          المجموعة الثانية: صفحات الطلاب مع شريط جانبي
        */}
        <Route element={<StudentLayout />}>
          <Route path="/student" element={<StudentOpportunityPage />} />
          <Route path="/student/opportunities" element={<StudentOpportunityPage />} />
          <Route path="/student/account" element={<StudentAccountPage />} />
          <Route path="/student/requests" element={<StudentRequestsPage />} />
          <Route path="/student/distinguished" element={<StudentDistinguishedPage />} />
        </Route>

        {/* 
          ← المجموعة الجديدة: صفحات الشركات مع شريط جانبي
        */}
        <Route element={<CompanyLayout />}>
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/account" element={<CompanyAccountPage />} />
          <Route path="/trainees" element={<TraineesPage />} />
          <Route path="/distinguished" element={<DistinguishedPage />} />
          <Route path="/Request" element={<RequestsPage />} />
        </Route>

        {/* 
          المجموعة الثالثة: صفحات الجامعة مع شريط جانبي
        */}
        <Route element={<UniversityLayout />}>
          <Route path="/" element={<UniversityRequestsPage />} />
          <Route path="/university/requests" element={<UniversityRequestsPage />} />
          <Route path="/university/account" element={<UniversityAccountPage />} />
          <Route path="/university/distinguished" element={<UniversityDistinguishedPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
