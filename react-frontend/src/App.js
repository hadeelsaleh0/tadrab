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
import Layout from "./Layout";
import DistinguishedPage from "./pages/DistinguishedPage";
import CompanyAccountPage from "./pages/CompanyAccountPage";
import TraineesPage from "./pages/TraineesPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* صفحات بدون سايدبار */}
        <Route path="/login" element={<SignInPage />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student-form" element={<StudentForm />} />
        <Route path="/company-form" element={<CompanyForm />} />

        {/* صفحات مع سايدبار */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/distinguished" element={<DistinguishedPage />} />
          <Route path="/account" element={<CompanyAccountPage />} />
          <Route path="/trainees" element={<TraineesPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
