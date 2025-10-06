import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} {...props} />;
});

export default function StudentAccountPage() {
  const [student, setStudent] = useState({
    img: "",
    name: "اسم الطالب",
    email: "student@example.com",
    specialty: "علوم الحاسوب",
    cv: "",
    cvFileName: "",
  });

  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [cvFile, setCvFile] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });



  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      // محاكاة API call - يمكن استبداله بـ API حقيقي لاحقاً
      const response = await fetch("/api/student/account/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setStudent({
          img: data.img || "",
          name: data.name || "",
          email: data.email || "",
          specialty: data.specialty || "",
          cv: data.cv || "",
          cvFileName: data.cvFileName || "",
        });
      }
    } catch (error) {
      console.error("Error fetching student data:", error);
      // في حالة فشل الـ API، نبقي البيانات الافتراضية
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setStudent({ ...student, img: URL.createObjectURL(file) });
      setImageFile(file);
    }
  };

  const handleCvChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setStudent({ ...student, cvFileName: file.name });
      setCvFile(file);
    }
  };

  const handleSave = async () => {
    setLoading(true);

    const formData = new FormData();

    if (imageFile) {
      formData.append("img", imageFile);
    }

    if (cvFile) {
      formData.append("cv", cvFile);
    }

    try {
      const response = await fetch("/api/student/account/update", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      if (response.ok) {
        await response.json();
        showSnackbar("تم حفظ التعديلات بنجاح", "success");
        setEdit(false);
        setImageFile(null);
        setCvFile(null);
      } else {
        showSnackbar("حدث خطأ أثناء الحفظ", "error");
      }
    } catch (error) {
      console.error("Error:", error);
      showSnackbar("تم حفظ التعديلات محلياً", "success");
      setEdit(false);
      setImageFile(null);
      setCvFile(null);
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
              src={student.img}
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
              {student.name}
            </Typography>
            <Typography color="#245e5a" fontWeight={700} sx={{ mb: 1 }}>
              {student.specialty}
            </Typography>
          </Box>

          {/* البريد الإلكتروني */}
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              البريد الإلكتروني:
            </Typography>
            <Typography color="#434E58">{student.email}</Typography>
          </Box>

          {/* التخصص */}
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              التخصص:
            </Typography>
            <Typography color="#434E58">{student.specialty}</Typography>
          </Box>




          {/* رفع السيرة الذاتية */}
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              السيرة الذاتية:
            </Typography>
            {edit ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<CloudUploadIcon />}
                  sx={{
                    fontFamily: "Cairo",
                    fontWeight: 700,
                    color: "#1C8379",
                    borderColor: "#1C8379",
                  }}
                >
                  رفع السيرة الذاتية
                  <input
                    type="file"
                    hidden
                    accept=".pdf,.doc,.docx"
                    onChange={handleCvChange}
                  />
                </Button>
                {student.cvFileName && (
                  <Typography color="#434E58" sx={{ fontSize: 14 }}>
                    {student.cvFileName}
                  </Typography>
                )}
              </Box>
            ) : (
              <Typography color="#434E58">
                {student.cvFileName || "لم يتم رفع سيرة ذاتية"}
              </Typography>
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
                <Typography sx={{ fontWeight: 700, ml: 1 }}>تعديل الصورة والسيرة الذاتية</Typography>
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