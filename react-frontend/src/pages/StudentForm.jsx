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
    {
      key: "name",
      label: "اسم الطالب:",
      placeholder: "أدخل اسم الطالب",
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
      label: "الرقم الجامعي:",
      placeholder: "أدخل الرقم الجامعي",
      type: "text",
    },
  ];

  // الكليات والتخصصات
  const collegeMajors = {
    "كلية الطب": ["الطب البشري"],
    "كلية الهندسة": [
      "الهندسة المدنية",
      "الهندسة المعمارية ",
      "الهندسة الصناعية",
      "الهندسة الكهربائية",
      "الهندسة الميكانيكية",
      "الهندسة الحاسوبية",
      "الذكاء الاصطناعي",
      "هندسة النظم الذكية",
    ],
    "كلية تكنولوجيا المعلومات": [
      "علم الحاسوب",
      "تطوير البرمجيات",
      "تكنولوجيا المعلومات",
      "حوسبة الويب",
      "الوسائط المتعددة",
      "الحوسبة المتنقلة ",
    ],
    "كلية العلوم": [
      "الكيمياء",
      "الرياضيات",
      "الفيزياء",
      "الأحياء",
      "علوم الأرض والبيئة",
      "الكيمياء الحيوية",
      "علوم البحار",
      "الإنتاج النباتي",
      "التكنولوجيا الحيوية",
      "رياضيات فرعي كمبيوتر",
    ],
    "كلية العلوم الصحية": [
      "العلوم الطبية المخبرية",
      "البصريات",
      "العلاج الطبيعي",
      "تقنيات التصوير الطبي",
      "التغذية السريرية ",
    ],
    "كلية التمريض": ["التمريض", "القبالة"],
    "كلية الاقتصاد والعلوم الإدارية": [
      "المحاسبة (باللغة العربية)",
      "إدارة الأعمال (باللغة العربية)",
      "المحاسبة (باللغة الإنجليزية)",
      "إدارة الأعمال (باللغة الإنجليزية)",
      "التسويق والريادة والابتكار",
      "التسويق والتجارة الالكترونية",
      "العلوم السياسية والاعلام",
      "الاقتصاد والعلوم السياسية",
      "الاقتصاد فرعي الاحصاء التطبيقي",
      "المحاسبة  فرعي تكنولوجيا المعلومات",
      "الاقتصاد الرقمي وتكنولوجيا المال",
      "العلوم المالية والمصرفية   ",
    ],
    "كلية الشريعة والقانون": [
      "الشريعة الإسلامية",
      "الشريعة الاسلامية فرعي فتوى وتحكيم",
      "اصول الدين (عام)",
      "الشريعة والقانون",
      "الدعوة والاعلام",
    ],
    "كلية الآداب": [
      "اللغة العربية ",
      "اللغة العربية فرعي صحافة  ",
      "اللغة العربية فرعي التدقيق اللغوي  ",

      "اللغة الإنجليزية ",
      "اللغة الانجليزية فرعي ترجمة ",
      "اللغة الانجليزية فرعي صحافة واعلام ",
      "الجغرافيا",
      "الجغرافيا (فرعي نظم المعلومات الجغرافية )",
      "الصحافة والاعلام ",
      "الاعلام الرقمي ",
      "الخدمة الاجتماعية",
      "التاريخ والآثار",
      "التاريخ فرعي الدراسات الاسرائيلية",
      "الصحافة والاعلام فرعي تكنولوجيا الاذاعة والتلفزيون ",
    ],

    "كلية التربية": [
      "تعليم اللغة العربية ",
      "تعليم اللغة الانجليزية ",
      "تعليم العلوم ",
      "تعليم الرياضيات  ",
      "تعليم الاجتماعيات  ",
      "تعليم التربية الاسلامية  ",
      "المرحلة الاساسية  ",
      "الارشاد النفسي والتوجيه التربوي",
      "الكيمياء وأساليب تدريسها",
      " الفيزياء وأساليب تدريسها",
      " الاحياء وأساليب تدريسها",
      "الحاسوب وأساليب تدريسه",
      "اللغة العربية وأساليب تدريسها ",
      "اللغة الإنجليزية وأساليب تدريسها ",
      "التاريخ وأساليب تدريسه",
      "الجغرافيا وأساليب تدريسها",
      "الرياضيات وأساليب تدريسها",
    ],
  };

  // تحديث القيم
  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  // عند تغيير الكلية نصفّر التخصص ونمسح الأخطاء
  const handleCollegeChange = (e) => {
    setCollege(e.target.value);
    setMajor("");
    setErrors((prev) => ({ ...prev, college: "", major: "" }));
  };

  // التحقق
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "قم بتعبئة الحقل";
    if (!formData.email.trim()) newErrors.email = "قم بتعبئة الحقل";
    if (!formData.password.trim()) newErrors.password = "قم بتعبئة الحقل";
    if (!formData.studentId.trim()) newErrors.studentId = "قم بتعبئة الحقل";
    if (!major) newErrors.major = "قم بتعبئة الحقل";
    if (!college) newErrors.college = "قم بتعبئة الحقل";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // إرسال
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      // بيانات الإرسال
      const payload = { ...formData, major, college };
      try {
        const response = await fetch("/api/Registration-student", {
          method: "POST",
          headers: { "Content-Type": "application/json",
                     "Accept": "application/json" 
                    },
          body: JSON.stringify(payload),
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
            paddingTop: isSmDown ? "8px" : "10px",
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
        fontSize: { xs: "16px", sm: "15px", lg: "18px" },
        textAlign: "right",
        color: "gray",
        mb: 0.5,
        px: 1,
      }}
    >
      الكلية :
    </Typography>
    <FormControl fullWidth error={!!errors.college}>
      <Select
        value={college || ""}
        onChange={handleCollegeChange}
        displayEmpty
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
              mt: { xs: 1.5, sm: 2, md: 2.5 },
              maxHeight: { xs: 110, sm: 110, md: 140 },
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              "& .MuiMenuItem-root": {
                fontFamily: "Cairo, sans-serif",
                direction: "rtl",
                textAlign: "right",
                px: { xs: 2, sm: 1.5, md: 2 },
                py: { xs: 0.2, sm: 0.6, md: 0.8 },
                fontSize: { xs: "13px", sm: "14px", md: "15px", lg: "12px" },
                minHeight: { xs: 32, sm: 38, md: 42 },
              },
            },
          },
        }}
      >
        <MenuItem value="" disabled sx={{ fontSize: "14px", color: "gray" }}>
          أدخل اسم الكلية
        </MenuItem>
        {Object.keys(collegeMajors).map((c) => (
          <MenuItem key={c} value={c}>
            {c}
          </MenuItem>
        ))}
      </Select>
      {errors.college && <FormHelperText>{errors.college}</FormHelperText>}
    </FormControl>
  </Box>

  {/* التخصص */}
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
      التخصص الجامعي :
    </Typography>
    <FormControl fullWidth error={!!errors.major}>
      <Select
        value={major || ""}
        onChange={(e) => {
          setMajor(e.target.value);
          setErrors((prev) => ({ ...prev, major: "" }));
        }}
        displayEmpty
        disabled={!college}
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
              mt: { xs: 1.5, sm: 2, md: 2.5 },
              maxHeight: { xs: 110, sm: 110, md: 140 },
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              "& .MuiMenuItem-root": {
                fontFamily: "Cairo, sans-serif",
                direction: "rtl",
                textAlign: "right",
                px: { xs: 2, sm: 1.5, md: 2 },
                py: { xs: 0.2, sm: 0.6, md: 0.8 },
                fontSize: { xs: "13px", sm: "14px", md: "15px", lg: "10px" },
                minHeight: { xs: 32, sm: 38, md: 42 },
              },
            },
          },
        }}
      >
        <MenuItem value="" disabled sx={{ fontSize: "14px", color: "gray" }}>
          {college ? "أدخل التخصص الجامعي" : "اختر الكلية أولاً"}
        </MenuItem>
        {college &&
          collegeMajors[college]?.map((m) => (
            <MenuItem key={m} value={m}>
              {m}
            </MenuItem>
          ))}
      </Select>
      {errors.major && <FormHelperText>{errors.major}</FormHelperText>}
    </FormControl>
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
