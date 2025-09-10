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
  FormControl,
  FormHelperText,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function StudentForm({ role, isSmDown, isMdDown }) {
  const [showPassword, setShowPassword] = useState(false);
  const [businessField, setBusinessField] = useState("");
  const [address, setAddress] = useState("");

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
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    studentId: "",
    phone: "",
    image: null,
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "قم بتعبئة الحقل";
    if (!formData.email.trim()) newErrors.email = "قم بتعبئة الحقل";
    if (!formData.password.trim()) newErrors.password = "قم بتعبئة الحقل";
    if (!formData.phone.trim()) newErrors.phone = "قم بتعبئة الحقل";
    if (!address.trim()) newErrors.address = "قم بتعبئة الحقل";
    if (!businessField.trim()) newErrors.businessField = "قم بتعبئة الحقل";
    if (!formData.description.trim()) newErrors.description = "قم بتعبئة الحقل";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("email", formData.email);
      form.append("password", formData.password);
      form.append("phone", formData.phone);
      form.append("companyId", formData.companyId);
      form.append("description", formData.description);
      form.append("businessField", businessField);
      form.append("address", address);
      if (formData.image) form.append("image", formData.image);

      try {
        const response = await fetch("/api/Registration-company", {
          method: "POST",
          headers: {"Accept": "application/json" // أضف هذا السطر فقط
          },
          body: form,
        });
        if (response.ok) {
          alert("تم الحفظ بنجاح");
          // يمكنك إعادة توجيه المستخدم أو تصفير النموذج هنا
        } else {
          const data = await response.json();
          alert(data.message || "حدث خطأ أثناء التسجيل");
        }
      } catch (err) {
        alert("فشل الاتصال بالخادم");
      }
    }
  };

  const renderField = ({ key, label, placeholder, type }) => (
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
          mt: -1.5,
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
                  aria-label={
                    showPassword ? "اخفاء كلمة المرور" : "اظهار كلمة المرور"
                  }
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
            ...(type === "password" ? { paddingRight: 25 } : {}),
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
            paddingTop: isSmDown ? "8px" : "5px",
            paddingRight: type === "password" ? "0px" : "14px",
            paddingLeft: "14px",
            fontSize: isSmDown ? "14px" : "15px",
            background: "#ECF1F6",
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#f1f1f1",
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

      {/* رقم الهاتف + التسجيل التجاري */}
      <Box sx={{ display: "flex", gap: 2, width: "425px", mr: 0, mt: 2.8 }}>
        <Box sx={{ flex: 0.5 }}>
          <Typography
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              textAlign: "right",
              color: "gray",
              mb: 0.5,
              px: 0.5,
            }}
          >
            رقم الهاتف:
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="أدخل رقم الهاتف"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            error={!!errors.phone}
            helperText={errors.phone}
            sx={{
              width: "100%",
              height: isSmDown ? 40 : 30,
              borderRadius: "12px",
              background: "#ECF1F6",
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                paddingTop: isSmDown ? "8px" : "2px",
                paddingLeft: "14px",
                fontSize: isSmDown ? "14px" : "15px",
                background: "#ECF1F6",
                height: "40px",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#f1f1f1",
              },
            }}
          />
        </Box>

        <Box sx={{ flex: 0.5 }}>
          <Typography
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              textAlign: "right",
              color: "gray",
              mb: 0.5,
              px: 0.5,
            }}
          >
            رقم التسجيل التجاري:
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="أدخل التسجيل التجاري"
            value={formData.companyId}
            onChange={(e) => handleChange("companyId", e.target.value)}
            error={!!errors.companyId}
            sx={{
              width: "100%",
              height: isSmDown ? 40 : 30,
              borderRadius: "12px",
              background: "#ECF1F6",
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                paddingTop: isSmDown ? "8px" : "2px",
                paddingLeft: "14px",
                fontSize: isSmDown ? "14px" : "15px",
                background: "#ECF1F6",
                height: "40px",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#f1f1f1",
              },
            }}
          />
        </Box>
      </Box>

      {/* الصورة + الوصف */}
      <Box sx={{ display: "flex", gap: 2, width: "425px", mr: 0, mt: 2 }}>
    <Box sx={{ flex: 0.5 }}>
  <Typography
    sx={{
      fontFamily: "Cairo, sans-serif",
      fontWeight: 500,
      fontSize: "16px",
      textAlign: "right",
      color: "gray",
      mb: 0.5,
      px: 1,
    }}
  >
    شعار الشركة:
  </Typography>

  <Button
    variant="outlined"
    component="label"
    sx={{
      width: "100%",
      height: 44,
      borderRadius: "12px",
      background: "#ECF1F6",
      color: "gray",
      borderColor: "#f1f1f1",
      textTransform: "none",
      fontSize: "14px",
      "&:hover": { borderColor: "#ccc", background: "#e6eef2" },
    }}
  >
    اختر ملف
    <input
      type="file"
      hidden
      onChange={(e) => handleChange("image", e.target.files[0])}
    />
  </Button>

  {formData.image && (
    <Typography
      sx={{
        mt: 1,
        fontSize: "13px",
        color: "#1C8379",
        textAlign: "right",
        fontFamily: "Cairo, sans-serif",
      }}
    >
      {formData.image.name}
    </Typography>
  )}
</Box>


        <Box sx={{ flex: 0.5 }}>
          <Typography
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              textAlign: "right",
              color: "gray",
              mb: 0.5,
              px: 1,
            }}
          >
            الوصف:
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="أدخل وصف الشركة"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            error={!!errors.description}
            helperText={errors.description}
            sx={{
              width: "100%",
              height: isSmDown ? 40 : 30,
              borderRadius: "12px",
              background: "#ECF1F6",
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                paddingTop: isSmDown ? "8px" : "2px",
                paddingLeft: "14px",
                fontSize: isSmDown ? "14px" : "15px",
                background: "#ECF1F6",
                height: "40px",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#f1f1f1",
              },
            }}
          />
        </Box>
      </Box>

      {/* مجال عمل الشركة + عنوان الشركة */}
<Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    maxWidth: { xs: "100%", sm: "500px", md: "700px", lg: "420px" },
    width: "100%",
    mx: "auto",
    mt: 1.5,
    gap: 3,
    
  }}
>
  {/* مجال عمل الشركة */}
  <Box sx={{ flex: 1 }}>
    <Typography
      sx={{
        fontFamily: "Cairo, sans-serif",
        fontWeight: 500,
        fontSize: { xs: "16px", sm: "15px", lg: "18px" },
        textAlign: "right",
        color: "gray",
        mb: 0.5,
        px: 1,
      }}
    >
      مجال عمل الشركة :
    </Typography>

    <FormControl fullWidth error={!!errors.businessField}>
      <Select
        value={businessField || ""}
        onChange={(e) => setBusinessField(e.target.value)}
        displayEmpty
        sx={{
          borderRadius: "12px",
          background: "#ECF1F6",
          textAlign: "right",
          color: "gray",
          height: { xs: 44, sm: 50, md: 50, lg: 40 },
          "& .MuiSelect-select": {
            textAlign: "right",
            fontSize: { xs: "14px", sm: "16px" },
          },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
             mt: { xs: 1.5, sm: 2, md: 2.5 },
              maxHeight: { xs: 110, sm: 110, md: 140 , lg:120 },
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              "& .MuiMenuItem-root": {
                fontFamily: "Cairo, sans-serif",
                direction: "rtl",
                textAlign: "right",
                px: 2,
                py: 1,
                fontSize: { xs: "13px", sm: "14px", md: "12px" },
                "&:hover": {
                  backgroundColor: "#f0f4f9",
                  color: "#1C8379",
                  fontWeight: "500",
                },
              },
            },
          },
        }}
      >
        <MenuItem value="" disabled sx={{ fontSize: "14px", color: "#9CA4AB" }}>
          أدخل مجال العمل
        </MenuItem>
        <MenuItem value="الصحة والطب">الصحة والطب</MenuItem>
        <MenuItem value="الهندسة والبناء">الهندسة والبناء</MenuItem>
        <MenuItem value="التكنولوجيا والبرمجة">التكنولوجيا والبرمجة</MenuItem>
        <MenuItem value="الاتصالات والالكترونيات">الاتصالات والالكترونيات</MenuItem>
        <MenuItem value="العلوم والابحاث">العلوم والابحاث</MenuItem>
        <MenuItem value="الأعمال والاقتصاد">الأعمال والاقتصاد</MenuItem>
        <MenuItem value="التعليم والتدريب">التعليم والتدريب</MenuItem>
        <MenuItem value="القانون والشريعة">القانون والشريعة</MenuItem>
        <MenuItem value="الاعلام والدعوة">الاعلام والدعوة</MenuItem>
        <MenuItem value="المجتمع والخدمات الانسانية">المجتمع والخدمات الانسانية</MenuItem>
      </Select>
      {errors.businessField && <FormHelperText>{errors.businessField}</FormHelperText>}
    </FormControl>
  </Box>

  {/* عنوان الشركة */}
  <Box sx={{ flex: 1 }}>
    <Typography
      sx={{
        fontFamily: "Cairo, sans-serif",
        fontWeight: 500,
        fontSize: { xs: "16px", sm: "15px", lg: "18px" },
        textAlign: "right",
        color: "gray",
        mb: 0.5,
        px: 1,
      }}
    >
      عنوان الشركة :
    </Typography>

    <FormControl fullWidth error={!!errors.address}>
      <Select
  value={address || ""}
        onChange={(e) => setAddress(e.target.value)}
        displayEmpty
        sx={{
          borderRadius: "12px",
          background: "#ECF1F6",
          textAlign: "right",
          color: "gray",
          height: { xs: 45, sm: 50, md: 50, lg: 40 },
          "& .MuiSelect-select": {
            textAlign: "right",
            fontSize: { xs: "12px", sm: "14px", md: "15px", lg: "16px" },
            py: { xs: 0.5, sm: 1 },
          },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              mt: { xs: 1.5, sm: 2, md: 2.5 },
              maxHeight: { xs: 110, sm: 110, md: 140 , lg:120 },
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              "& .MuiMenuItem-root": {
                fontFamily: "Cairo, sans-serif",
                direction: "rtl",
                textAlign: "right",
                px: { xs: 1.5, sm: 2.5 },
                py: { xs: 0.3, sm: 0.6 },
                fontSize: { xs: "12px", sm: "14px", md: "15px", lg: "12px" },
                minHeight: { xs: 28, sm: 32, md: 36 },
              },
            },
          },
        }}
      >
        <MenuItem value="" disabled sx={{ fontSize: { xs: "12px", sm: "14px" }, color: "#9CA4AB" }}>
          أدخل عنوان الشركة
        </MenuItem>
        <MenuItem value="غزة">غزة</MenuItem>
        <MenuItem value="جباليا">جباليا</MenuItem>
        <MenuItem value="بيت لاهيا">بيت لاهيا</MenuItem>
        <MenuItem value="بيت حانون">بيت حانون</MenuItem>
        <MenuItem value="النصيرات">النصيرات</MenuItem>
        <MenuItem value="المغازي">المغازي</MenuItem>
        <MenuItem value="البريج">البريج</MenuItem>
        <MenuItem value="دير البلح">دير البلح</MenuItem>
        <MenuItem value="خانيونس">خانيونس</MenuItem>
        <MenuItem value="رفح">رفح</MenuItem>
      </Select>
      {errors.address && <FormHelperText>{errors.address}</FormHelperText>}
    </FormControl>
  </Box>
</Box>


      {/* زر التسجيل */}
      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          mt:1,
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
