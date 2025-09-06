import React, { useState } from "react";
import { Box, Typography, TextField, Select, MenuItem, Button, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function StudentForm({ role, isSmDown, isMdDown }) {
  const [showPassword, setShowPassword] = useState(false);
  const [college, setCollege] = useState("");
  const [major, setMajor] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    studentId: "",
  });
  const [errors, setErrors] = useState({});

  // الحقول الأساسية
  const fields = [
    { key: "name", label: "اسم الطالب:", placeholder: "أدخل اسم الطالب", type: "text" },
    { key: "email", label: "البريد الإلكتروني:", placeholder: "أدخل البريد الإلكتروني", type: "text" },
    { key: "password", label: "كلمة المرور:", placeholder: "أدخل كلمة المرور", type: "password" },
    { key: "studentId", label: "الرقم الجامعي:", placeholder: "أدخل الرقم الجامعي", type: "text" },
  ];

  // تحديث القيم (ونمسح رسالة الخطأ للحقل عند التعديل)
  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  // التحقق
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "قم بتعبئة الحقل";
    if (!formData.email.trim()) newErrors.email ="قم بتعبئة الحقل";
    if (!formData.password.trim()) newErrors.password = "قم بتعبئة الحقل";
    if (!formData.studentId.trim()) newErrors.studentId = "قم بتعبئة الحقل";
    if (!major) newErrors.major ="قم بتعبئة الحقل";
    if (!college) newErrors.college ="قم بتعبئة الحقل";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // إرسال
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("تم الحفظ بنجاح ");
      console.log("بيانات الطالب:", { ...formData, major, college });
    }
  };

  const collegeMajors = {
    "كلية الهندسة": ["هندسة مدنية", "هندسة كهرباء", "هندسة معمارية"],
    "كلية العلوم": ["رياضيات", "فيزياء", "كيمياء"],
    "كلية تكنولوجيا المعلومات": ["علوم الحاسوب", "نظم معلومات", "ذكاء اصطناعي"],
  };

  // عند تغيير الكلية نصفّر التخصص ونمسح أخطاء الكلية/التخصص
  const handleCollegeChange = (e) => {
    setCollege(e.target.value);
    setMajor("");
    setErrors((prev) => ({ ...prev, college: "", major: "" }));
  };

  const renderField = ({ key, label, placeholder, type }, idx) => (
    <Box
      key={key}
      sx={{
        width: "100%",
        mb: isSmDown ? 1 : 1.5,
        maxWidth: isMdDown ? "100%" : 427,
        minWidth: isMdDown ? 0 : 427,
        mx: isMdDown ? 0 : "auto",
      }}
    >
      <Typography
        sx={{
          fontFamily: "Cairo, sans-serif",
          fontWeight: 500,
          fontSize: isSmDown ? "15px" : isMdDown ? "16px" : "18px",
          textAlign: "right",
          color: "gray",
          mb: 0.5,
          px: 1,
          direction: "rtl",
        }}
      >
        {label}
      </Typography>

      <TextField
        InputProps={{
          endAdornment:
            type === "password" ? (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                  size="small"
                  aria-label={showPassword ? "اخفاء كلمة المرور" : "اظهار كلمة المرور"}
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ) : null,
        }}
        inputProps={{
          dir: "ltr",
          style: {
            textAlign: "right",
            ...(type === "password" ? { paddingRight: 25 } : {}), // فقط لحقل الباسورد
          },
        }}
        fullWidth
        size="small"
        type={type === "password" && showPassword ? "text" : type}
        placeholder={placeholder}
        value={formData[key]}
        onChange={(e) => handleChange(key, e.target.value)}
        error={!!errors[key]}
        helperText={errors[key]}
        sx={{
          width: "100%",
          height: isSmDown ? 40 : 44,
          borderRadius: "12px",
          background: "#ECF1F6",
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            paddingTop: isSmDown ? "8px" : "10px",
            paddingRight: type === "password" ? "0px" : "14px",
            paddingLeft: "14px",
            fontSize: isSmDown ? "14px" : "15px",
            background: "#ECF1F6",
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#f1f1f1",
          },

          "& input[type=password]::-ms-reveal": { display: "none" },
          "& input[type=password]::-ms-clear": { display: "none" },
          "& input[type=password]::-webkit-credentials-auto-fill-button": {
            display: "none",
          },
          "& input[type=password]::-webkit-clear-button": { display: "none" },
          "& input[type=password]::-webkit-inner-spin-button": { display: "none" },
          "& input[type=password]::-webkit-password-toggle": { display: "none" },
          "& input[type=password]::-webkit-textfield-decoration-container": {
            display: "none",
          },
        }}
      />

    </Box>
  );

  if (role !== "student") return null;

  return (
    <form onSubmit={handleSubmit}>
      {/* الحقول الأساسية */}
      {fields.map(renderField)}

      {/* الكلية + التخصص */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          maxWidth: { xs: "100%", sm: "500px", md: "700px", lg: "420px" },
          width: "100%",
          mx: "auto",
          mt: 3.5,
          gap: 3,
        }}
      >

        {/* الكلية */}
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 500,
              fontSize: { xs: "12px", sm: "12px", lg:"18px"  },
              textAlign: "right",
              color: "gray",
              mb: 0.5,
              px: 1,
            }}
          >
             الكلية :
          </Typography>
          <Select
            value={college}
            onChange={handleCollegeChange} // استخدم الدالة اللي تصفّر التخصص
            displayEmpty
            fullWidth
            error={!!errors.college}
            sx={{
              borderRadius: "12px",
              background: "#ECF1F6",
              textAlign: "right",
              color:"gray",
              height: { xs: 40, sm: 50, lg: 45 },
              "& .MuiSelect-select": {
                textAlign: "right",
                fontSize: { xs: "14px", sm: "16px" },
              },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  borderRadius: "12px",
                  mt: 2,
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                  "& .MuiMenuItem-root": {
                    fontFamily: "Cairo, sans-serif",
                    direction: "rtl",
                    textAlign: "right",
                    px: { xs: 2, sm: 1.5, md: 2 },
                    py: { xs: 0.2, sm: 0.6, md: 0.8 },
                    fontSize: { xs: "13px", sm: "14px", md: "15px", lg: "16px" },
                    minHeight: { xs: 32, sm: 38, md: 42 },
                  },
                },
              },
            }}
          >
            <MenuItem value="" disabled sx={{ fontSize: "14px", color: "gray" }}>
              أدخل اسم الكلية
            </MenuItem>
            <MenuItem value="كلية الهندسة">كلية الهندسة</MenuItem>
            <MenuItem value="كلية العلوم">كلية العلوم</MenuItem>
            <MenuItem value="كلية تكنولوجيا المعلومات">كلية تكنولوجيا المعلومات</MenuItem>
          </Select>
          {errors.college && (
            <Typography sx={{ color: "red", fontSize: "13px", mt: 0.5, textAlign: "right" }}>
              {errors.college}
            </Typography>
          )}
        </Box>


        {/* التخصص */}
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 500,
              fontSize: { xs: "11px", sm: "11px", lg:"18px"  },
              textAlign: "right",
              color: "gray",
              mb: 0.5,
              px: 1,
            }}
          >
            التخصص الجامعي :
          </Typography>
          <Select
            value={major}
            onChange={(e) => { setMajor(e.target.value); setErrors(prev => ({ ...prev, major: "" })); }}
            displayEmpty
            fullWidth
            error={!!errors.major}
            disabled={!college} // معطّل التخصص إذا ما اخترنا كلية
            sx={{
              borderRadius: "12px",
              background: "#ECF1F6",
              textAlign: "right",
              color:"gray",
              height: { xs: 40, sm: 50, lg: 45 },
              "& .MuiSelect-select": {
                textAlign: "right",
                fontSize: { xs: "14px", sm: "16px" },
              },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  borderRadius: "12px",
                  mt: 2,
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                  "& .MuiMenuItem-root": {
                    fontFamily: "Cairo, sans-serif",
                    direction: "rtl",
                    textAlign: "right",
                    px: { xs: 2, sm: 1.5, md: 2 },
                    py: { xs: 0.2, sm: 0.6, md: 0.8 },
                    fontSize: { xs: "13px", sm: "14px", md: "15px", lg: "16px" },
                    minHeight: { xs: 32, sm: 38, md: 42 },
                  },
                },
              },
            }}
          >
            <MenuItem value="" disabled sx={{ fontSize: "14px", color: "gray" }}>
              {college ? "أدخل التخصص الجامعي" : "اختر الكلية أولاً"}
            </MenuItem>
            {college && collegeMajors[college]?.map((m) => (
              <MenuItem key={m} value={m}>
                {m}
              </MenuItem>
            ))}
          </Select>

          {errors.major && (
            <Typography sx={{ color: "red", fontSize: "13px", mt: 0.5, textAlign: "right" }}>
              {errors.major}
            </Typography>
          )}
        </Box>

      </Box>


       {/* زر التسجيل */}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          mt: 2,
          bgcolor: "#1C8379",
          color: "#fff",
          fontWeight: "bold",
          fontSize: { xs: "14px", sm: "20px", md: "18px", lg: "20px" },
          py: { xs: 1.2, sm:.7 },
          borderRadius: "10px",
          maxWidth: { xs: "100%", sm: "480px", md: "420px" },
          mx: "auto",
          "&:hover": { bgcolor: "#15645d" },
        }}
      >
        تسجيل
      </Button>
    </form>
  );
}
