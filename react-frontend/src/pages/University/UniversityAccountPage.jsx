import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} {...props} />;
});

export default function UniversityAccountPage() {
  const [university, setUniversity] = useState({
    img: "",
    name: "الجامعة الإسلامية",
    email: "public@iugaza.edu.ps",
  });

  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    fetchUniversityData();
  }, []);

  const fetchUniversityData = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/university/account/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setUniversity({
          img: data.img || "",
          name: data.name || "الجامعة الإسلامية",
          email: data.email || "admin@iugaza.edu.ps",
        });
      }
    } catch (error) {
      console.error("Error fetching university data:", error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUniversity({ ...university, img: URL.createObjectURL(file) });
      setImageFile(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);

    const formData = new FormData();
    
    if (imageFile) {
      formData.append("img", imageFile);
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/university/account/update", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showSnackbar("تم حفظ الصورة بنجاح", "success");
        setEdit(false);
        setImageFile(null);
        
        // إعادة جلب البيانات من الخادم
        await fetchUniversityData();
        
        // أو تحديث الحالة مباشرة
        setUniversity(prevState => ({
          ...prevState,
          img: data.data.img + "?" + new Date().getTime(), // إضافة timestamp لتجديد الكاش
        }));
        
        // بعد الحفظ
        console.log("رابط الصورة الجديد:", data.data.img);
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
              src={university.img}
              sx={{
                width: 140,
                height: 140,
                bgcolor: "#E5E7EB",
                mb: 2,
                boxShadow: "0 2px 8px #317B7444",
                border: "2.5px solid #1C8379",
              }}
            >
              {university.name ? university.name.charAt(0) : "ج"}
            </Avatar>
            {edit && (
              <Button
                variant="text"
                component="label"
                size="small"
                sx={{
                  fontFamily: "Cairo",
                  fontWeight: 600,
                  color: "#1C8379",
                  fontSize: "0.75rem",
                  textDecoration: "underline",
                  mb: 1,
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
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
              {university.name}
            </Typography>
          </Box>

          {/* البريد الإلكتروني */}
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              البريد الإلكتروني:
            </Typography>
            <Typography color="#434E58">{university.email}</Typography>
          </Box>

          {/* اسم الجامعة */}
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              اسم الجامعة:
            </Typography>
            <Typography color="#434E58">{university.name}</Typography>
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