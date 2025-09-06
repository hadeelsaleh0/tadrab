import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function StudentForm({ role, isSmDown, isMdDown }) {
  const [showPassword, setShowPassword] = useState(false);
  const [businessField, setBusinessField] = useState(""); 
  const [address, setAddress] = useState(""); 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    studentId: "",
  });
  const [errors, setErrors] = useState({});

  // الحقول الأساسية
  const fields = [
    {
      key: "name",
      label: "اسم الشركة:",
      placeholder: "أدخل اسم الشركة",
      type: "text",
    },
    {
      key: "email",
      label: "البريد الإلكتروني:",
      placeholder: "أدخل البريد الإلكتروني",
      type: "text",
    },
    {
      key: "password",
      label: "كلمة المرور:",
      placeholder: "أدخل كلمة المرور",
      type: "password",
    },
    {
      key: "studentId",
      label: "رقم التسجيل التجاري :",
      placeholder: "أدخل التسجيل التجاري",
      type: "text",
    },
  ];

  // تحديث القيم
  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // التحقق
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "قم بتعبئة الحقل";
    if (!formData.email.trim()) newErrors.email = "قم بتعبئة الحقل";
    if (!formData.password.trim()) newErrors.password = "قم بتعبئة الحقل";
    if (!formData.studentId.trim())
      newErrors.studentId = "قم بتعبئة الحقل";
    if (!address) newErrors.address = "قم بتعبئة الحقل";
    if (!businessField) newErrors.businessField = "قم بتعبئة الحقل";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // إرسال
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("تم الحفظ بنجاح ");
      console.log("بيانات الطالب:", { ...formData, address, businessField });
    }
  };

  const renderField = ({ key, label, placeholder, type }, idx) => (
    <Box
      key={idx}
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
              <InputAdornment position="start">
                <IconButton
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="start"
                  size="small"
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
          ...(type === "password" && { paddingRight: "25px" }) //  الشرط
        } 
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
          // إلغاء الأيقونة الأصلية تبعت المتصفح
          "& input[type=password]::-ms-reveal": { display: "none" },
          "& input[type=password]::-ms-clear": { display: "none" },
          "& input[type=password]::-webkit-credentials-auto-fill-button": {
            display: "none",
          },
          "& input[type=password]::-webkit-clear-button": { display: "none" },
          "& input[type=password]::-webkit-inner-spin-button": {
            display: "none",
          },
          "& input[type=password]::-webkit-password-toggle": {
            display: "none",
          },
          "& input[type=password]::-webkit-textfield-decoration-container": {
            display: "none",
          },
        }}
      />
    </Box>
  );

  if (role !== "company") return null;

  return (
    <form onSubmit={handleSubmit}>
      {/* الحقول الأساسية */}
      {fields.map(renderField)}

      {/* مجال عمل الشركة + عنوان الشركة */}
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

        {/* مجال عمل الشركة */}
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 500,
              fontSize: { xs: "12px", sm: "12px" , lg:"18px" },
              textAlign: "right",
              color: "gray",
              mb: 0.5,
              px: 1,
            }}
          >
             مجال عمل الشركة :
          </Typography>
           <Select
            value={businessField}
            onChange={(e) => setBusinessField(e.target.value)}
            displayEmpty
            fullWidth
            error={!!errors.businessField}
            sx={{
              borderRadius: "12px",
              background: "#ECF1F6",
              textAlign: "right",
              color: "gray",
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
            <MenuItem value="" disabled sx={{ fontSize: "14px", color: "#9CA4AB" }}>
              أدخل مجال العمل
            </MenuItem>
            <MenuItem value="الهندسة والبنية التحتية">الهندسة والبنية التحتية</MenuItem>
             <MenuItem value="التعليم والبحث العلمي">التعليم والبحث العلمي</MenuItem>
             <MenuItem value="تكنولوجيا المعلومات">تكنولوجيا المعلومات</MenuItem>
          </Select>
          {errors.businessField && (
            <Typography
              sx={{
                color: "red",
                fontSize: "13px",
                mt: 0.5,
                textAlign: "right",
              }}
            >
              {errors.businessField}
            </Typography>
          )}
        </Box>


        {/* عنوان الشركة */}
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
             عنوان الشركة :
          </Typography>
          <Select
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            displayEmpty
            fullWidth
            error={!!errors.address}
            sx={{
              borderRadius: "12px",
              background: "#ECF1F6",
              textAlign: "right",
              color: "gray",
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
            <MenuItem value="" disabled sx={{ fontSize: "14px", color: "#9CA4AB" }}>
              أدخل عنوان الشركة
            </MenuItem>
            <MenuItem value="غزة">غزة</MenuItem>
            <MenuItem value="القدس">رفح</MenuItem>
            <MenuItem value="الخليل">خانيونس</MenuItem>
          </Select>
          {errors.address && (
            <Typography
              sx={{
                color: "red",
                fontSize: "13px",
                mt: 0.5,
                textAlign: "right",
              }}
            >
              {errors.address}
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
          py: { xs: 1.2, sm: 0.7 },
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
