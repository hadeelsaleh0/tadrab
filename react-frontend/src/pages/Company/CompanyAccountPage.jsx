import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} {...props} />;
});

export default function CompanyAccountPage() {
  const [company, setCompany] = useState({
    img: "",
    name: "اسم الشركة",
    specialty: "تخصص الشركة",
    description: "وصف الشركة يظهر هنا ويمكن تعديله.",
    phone: "0599999999",
    location: "العنوان هنا",
    commercialNumber: "123456789",
  });

  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // قائمة المدن نفس الموجودة في CompanyForm
  const cities = [
    "غزة",
    "جباليا",
    "بيت لاهيا",
    "بيت حانون",
    "النصيرات",
    "المغازي",
    "البريج",
    "دير البلح",
    "خانيونس",
    "رفح",
  ];

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const fetchCompanyData = async () => {
    try {
      const response = await fetch("/api/company/account/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();

      if (response.ok) {
        setCompany({
          img: data.img || "",
          name: data.name || "",
          specialty: data.specialty || "",
          description: data.description || "",
          phone: data.phone || "",
          location: data.location || "",
          commercialNumber: data.commercialNumber || "",
        });
      }
    } catch (error) {
      console.error("Error fetching company data:", error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCompany({ ...company, img: URL.createObjectURL(file) });
      setImageFile(file);
    }
  };

  const handleSave = async () => {
    if (!company.name.trim()) {
      showSnackbar("اسم الشركة مطلوب", "warning");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("name", company.name);
    formData.append("specialty", company.specialty);
    formData.append("description", company.description);
    formData.append("phone", company.phone);
    formData.append("location", company.location);
    formData.append("commercialNumber", company.commercialNumber);

    if (imageFile) {
      formData.append("img", imageFile);
    }

    try {
      const response = await fetch("/api/company/account/update", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showSnackbar("تم حفظ التعديلات بنجاح", "success");
        setEdit(false);
        setImageFile(null);
        
        // تحديث البيانات المعروضة مع الصورة الجديدة
        setCompany({
          img: data.data.img || "",
          name: data.data.name || "",
          specialty: data.data.specialty || "",
          description: data.data.description || "",
          phone: data.data.phone || "",
          location: data.data.location || "",
          commercialNumber: data.data.commercialNumber || "",
        });
      } else {
        showSnackbar(data.message || "حدث خطأ أثناء الحفظ", "error");
      }
    } catch (error) {
      console.error("Error:", error);
      showSnackbar("حدث خطأ أثناء الاتصال بالخادم", "error");
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        py: 4,
        px: 1,
        fontFamily: "Cairo, system-ui, sans-serif",
        width: "100%",
      }}
    >
      {/* محتوى الصفحة الرئيسية */}
      <Box
        sx={{
          width: "100%",
          bgcolor: "#fff",
          borderRadius: 4,
          boxShadow: "0 4px 24px #1C837933",
          p: { xs: 2, md: 6 },
          fontFamily: "Cairo, sans-serif",
          mt: 2,
        }}
      >
        <Box
          sx={{
            bgcolor: "#fff",
            borderRadius: 4,
            boxShadow: "0 4px 24px #1C837933",
            p: { xs: 2, md: 6 },
            fontFamily: "Cairo, sans-serif",
            mt: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Avatar
              src={company.img}
              sx={{
                width: 140,
                height: 140,
                bgcolor: "#E5E7EB",
                mb: 2,
                boxShadow: "0 2px 8px #317B7444",
                border: "2.5px solid #1C8379",
              }}
            />
            {edit && (
              <Button
                variant="outlined"
                component="label"
                sx={{
                  mb: 2,
                  fontFamily: "Cairo",
                  fontWeight: 700,
                  color: "#1C8379",
                  borderColor: "#1C8379",
                }}
              >
                تعديل الصورة
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </Button>
            )}
            <Typography
              variant="h5"
              fontWeight={900}
              color="#317B74"
              sx={{ mb: 1 }}
            >
              {company.name}
            </Typography>
            <Typography color="#245e5a" fontWeight={700} sx={{ mb: 1 }}>
              {company.specialty}
            </Typography>
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              الوصف:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                multiline
                minRows={2}
                value={company.description}
                onChange={(e) =>
                  setCompany({ ...company, description: e.target.value })
                }
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.description}</Typography>
            )}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              رقم الجوال:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                value={company.phone}
                onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.phone}</Typography>
            )}
          </Box>
          {/* العنوان مع القائمة المنسدلة */}
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              العنوان:
            </Typography>
            {edit ? (
              <FormControl fullWidth sx={{ mb: 1 }}>
                <InputLabel
                  sx={{
                    fontFamily: "Cairo",
                    "&.Mui-focused": { color: "#1C8379" },
                  }}
                >
                </InputLabel>
                <Select
                  value={company.location}
                  onChange={(e) => setCompany({ ...company, location: e.target.value })}
                  sx={{
                    fontFamily: "Cairo",
                    textAlign: "right",
                    "& .MuiSelect-select": {
                      textAlign: "right",
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderRadius: 2,
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#1C8379",
                    },
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        "& .MuiMenuItem-root": {
                          fontFamily: "Cairo",
                          direction: "rtl",
                          textAlign: "right",
                          "&:hover": {
                            backgroundColor: "#f0f4f9",
                            color: "#1C8379",
                          },
                        },
                      },
                    },
                  }}
                >
                  {cities.map((city) => (
                    <MenuItem key={city} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            ) : (
              <Typography color="#434E58">
                {company.location || "لا يوجد عنوان"}
              </Typography>
            )}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              الرقم التجاري:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                value={company.commercialNumber}
                onChange={(e) =>
                  setCompany({ ...company, commercialNumber: e.target.value })
                }
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.commercialNumber}</Typography>
            )}
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            {edit ? (
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#1C8379",
                  color: "#fff",
                  fontFamily: "Cairo",
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: "0 2px 8px #1C837933",
                  "&:hover": { bgcolor: "#317B74" },
                }}
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "جاري الحفظ..." : "حفظ التعديلات"}
              </Button>
            ) : (
              <IconButton
                sx={{
                  bgcolor: "#E5F6F3",
                  color: "#1C8379",
                  fontFamily: "Cairo",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  boxShadow: "0 2px 8px #1C837933",
                  "&:hover": { bgcolor: "#1C8379", color: "#fff" },
                }}
                onClick={() => setEdit(true)}
              >
                <EditIcon />
                <Typography sx={{ fontWeight: 700, ml: 1 }}>تعديل</Typography>
              </IconButton>
            )}
          </Box>
        </Box>
      </Box>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}