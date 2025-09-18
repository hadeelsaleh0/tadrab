import React, { useEffect, useState } from "react";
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
  Alert, // أضف هذا
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom"; // أضف هذا إذا لم يكن موجوداً

export default function CompanyForm({ role, isSmDown, isMdDown }) {
  useEffect(() => {
    document.title = "تسجيل شركة";
  }, []);

  const [showPassword, setShowPassword] = useState(false);
  const [businessField, setBusinessField] = useState("");
  const [address, setAddress] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState(""); // أضف هذا
  const navigate = useNavigate(); // أضف هذا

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
      key: "companyId",
      label: "رقم التسجيل التجاري (اختياري):",
      placeholder: "أدخل التسجيل التجاري",
      type: "text",
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    companyId: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // تعديل التحقق للباسوورد وجعل رقم التسجيل التجاري اختياري فعلاً
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "قم بتعبئة الحقل";
    if (!formData.email.trim()) newErrors.email = "قم بتعبئة الحقل";
    if (!formData.password.trim()) {
      newErrors.password = "قم بتعبئة الحقل";
    } else if (formData.password.length < 9) {
      newErrors.password = "كلمة المرور يجب أن تكون 9 أحرف أو أكثر";
    }
    // companyId اختياري، لا تضع شرط required عليه
    if (!address.trim()) newErrors.address = "قم بتعبئة الحقل";
    if (!businessField.trim()) newErrors.businessField = "قم بتعبئة الحقل";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg(""); // أضف هذا
    if (validate()) {
      const form = new FormData();
      form.append("name", formData.name);
      form.append("email", formData.email);
      form.append("password", formData.password);
      form.append("companyId", formData.companyId);
      form.append("businessField", businessField);
      form.append("address", address);

      try {
        const response = await fetch("/api/Registration-company", {
          method: "POST",
          headers: { "Accept": "application/json" },
          body: form,
        });
        if (response.ok) {
          setErrors({});
          setErrorMsg("");
          setSuccessMsg("تم إنشاء الحساب بنجاح! سيتم تحويلك إلى صفحة تسجيل الدخول.");
          setTimeout(() => {
            navigate("/login"); // غيّر المسار إذا كان مختلف عندك
          }, 1800);
        } else {
          const data = await response.json();
          if (
            (data.errors && data.errors.email) ||
            (data.message && data.message.includes("email"))
          ) {
            setErrors((prev) => ({
              ...prev,
              email: "البريد الإلكتروني مستخدم بالفعل.",
            }));
          } else if (
            (data.errors && data.errors.password) ||
            (data.message && data.message.includes("password"))
          ) {
            setErrors((prev) => ({
              ...prev,
              password: "كلمة المرور يجب أن تكون 9 أحرف أو أكثر",
            }));
          } else {
            setErrorMsg(data.message || "حدث خطأ أثناء التسجيل.");
          }
        }
      } catch (err) {
        setErrorMsg("فشل الاتصال بالخادم");
      }
    }
  };

  const renderField = ({ key, label, placeholder, type }) => (
    <Box
      key={key}
      sx={{
        width: "100%",
        mb: isSmDown ? 1 : 1.5,
        maxWidth: 430,
        mx: "auto",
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
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* رسالة النجاح بنفس ستايل الطالب */}
        {successMsg && (
          <Alert severity="success" sx={{ mb: 2, fontFamily: "Cairo" }}>
            {successMsg}
          </Alert>
        )}

        {/* رسالة الخطأ العامة */}
        {errorMsg && (
          <Box
            sx={{
              mb: 2,
              fontFamily: "Cairo",
              color: "#d32f2f",
              background: "#fff4f4",
              borderRadius: "8px",
              p: 2,
              textAlign: "center",
              maxWidth: 430,
              width: { xs: "100%", sm: "95%", md: "90%" },
              mx: "auto",
            }}
          >
            {errorMsg}
          </Box>
        )}

        {/* الحقول الأساسية */}
        {fields.map((field) => (
          <Box
            key={field.key}
            sx={{
              width: { xs: "100%", sm: "95%", md: "90%" },
              mb: 2.5,
              maxWidth: 430,
              mx: "auto",
            }}
          >
            {renderField(field)}
          </Box>
        ))}

        {/* مجال عمل الشركة + عنوان الشركة */}
        <Box
          sx={{
            width: { xs: "100%", sm: "95%", md: "90%" },
            maxWidth: 430,
            mx: "auto",
            mb: 2.5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2.5,
              width: "100%",
              alignItems: "flex-start",
            }}
          >
            {/* مجال عمل الشركة */}
            <Box sx={{ width: "50%" }}>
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
                    height: 44,
                    width: "100%",
                    "& .MuiSelect-select": {
                      textAlign: "right",
                      fontSize: { xs: "14px", sm: "16px" },
                    },
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        mt: { xs: 1.5, sm: 2, md: 2.5 },
                        maxHeight: { xs: 110, sm: 110, md: 140, lg: 120 },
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
            <Box sx={{ width: "50%" }}>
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
                    height: 44,
                    width: "100%",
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
                        maxHeight: { xs: 110, sm: 110, md: 140, lg: 120 },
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
        </Box>

        {/* زر التسجيل */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "#1C8379",
            color: "#fff",
            fontWeight: "bold",
            fontSize: { xs: "14px", sm: "20px", md: "18px", lg: "20px" },
            py: { xs: 1.2, sm: 0.7 },
            borderRadius: "10px",
            maxWidth: 430,
            width: { xs: "100%", sm: "95%", md: "90%" },
            mx: "auto",
            mt: 2,
            "&:hover": { bgcolor: "#15645d" },
          }}
        >
          تسجيل
        </Button>
      </Box>
    </form>
  );
}
