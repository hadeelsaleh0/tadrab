import React, { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import useMediaQuery from "@mui/material/useMediaQuery";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

// Sidebar component (نفس باقي الصفحات)
function Sidebar({ onClose }) {
  const isMobile = useMediaQuery("(max-width:900px)");
  return (
    <Card
      sx={{
        borderRadius: 4,
        position: isMobile ? "relative" : "fixed",
        top: isMobile ? undefined : 0,
        right: isMobile ? undefined : 0,
        height: isMobile ? "100%" : "100vh",
        width: isMobile ? "100%" : 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxSizing: "border-box",
        py: 4,
        px: 0,
        m: 0,
        zIndex: 1200,
        bgcolor: "#F8FAFC",
        boxShadow: "0 4px 24px #1C837933",
      }}
    >
      {isMobile && (
        <IconButton
          sx={{ position: "absolute", top: 12, left: 12 }}
          onClick={onClose}
        >
          <MenuIcon />
        </IconButton>
      )}
      <Avatar
        sx={{
          width: 70,
          height: 70,
          bgcolor: "#E5E7EB",
          mx: "auto",
          boxShadow: "0 2px 8px #317B7444",
        }}
      />
      <Typography
        variant="body1"
        color="#317B74"
        sx={{
          textAlign: "center",
          width: "100%",
          fontFamily: "Cairo",
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "1px",
          mt: 2,
        }}
      >
        welcome company name
      </Typography>
      <Box sx={{ width: "100%", mt: 4 }}>
        <Box sx={{ px: 3 }}>
          <Link to="/home" style={{ textDecoration: "none" }}>
            <Typography sx={{ py: 1.5, fontWeight: 700, color: "#317B74", fontFamily: "Cairo", borderRadius: 2, bgcolor: "#E5F6F3", mb: 1, textAlign: "center" }}>
              الرئيسية
            </Typography>
          </Link>
          <Link to="/opportunities" style={{ textDecoration: "none" }}>
            <Typography sx={{ py: 1.5, fontWeight: 700, color: "#317B74", fontFamily: "Cairo", borderRadius: 2, bgcolor: "#E5F6F3", mb: 1, textAlign: "center" }}>
              الفرص
            </Typography>
          </Link>
          <Link to="/requests" style={{ textDecoration: "none" }}>
            <Typography sx={{ py: 1.5, fontWeight: 700, color: "#317B74", fontFamily: "Cairo", borderRadius: 2, bgcolor: "#E5F6F3", mb: 1, textAlign: "center" }}>
              الطلبات
            </Typography>
          </Link>
          <Link to="/trainees" style={{ textDecoration: "none" }}>
            <Typography sx={{ py: 1.5, fontWeight: 700, color: "#317B74", fontFamily: "Cairo", borderRadius: 2, bgcolor: "#E5F6F3", mb: 1, textAlign: "center" }}>
              المتدربين
            </Typography>
          </Link>
          <Link to="/distinguished" style={{ textDecoration: "none" }}>
            <Typography sx={{
              py: 1.5,
              fontWeight: 700,
              color: "#317B74",
              fontFamily: "Cairo",
              borderRadius: 2,
              bgcolor: "#E5F6F3",
              mb: 1,
              textAlign: "center",
            }}>
              المتميزين
            </Typography>
          </Link>
          <Link to="/account" style={{ textDecoration: "none" }}>
            <Typography sx={{
              py: 1.5,
              fontWeight: 700,
              color: "#fff",
              fontFamily: "Cairo",
              borderRadius: 2,
              bgcolor: "#1C8379",
              mb: 1,
              textAlign: "center",
              border: "2px solid #1C8379"
            }}>
              حسابي
            </Typography>
          </Link>
        </Box>
      </Box>
      <Box sx={{ width: "100%", mt: 4, display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          sx={{
            borderRadius: 3,
            fontWeight: 900,
            width: "80%",
            fontFamily: "Cairo",
            fontSize: 18,
            bgcolor: "#317B74",
            boxShadow: "0 2px 8px #317B7444",
            py: 1.5,
            letterSpacing: "1px",
            color: "#fff",
            "&:hover": { bgcolor: "#245e5a" },
          }}
        >
          تسجيل الخروج
        </Button>
      </Box>
    </Card>
  );
}

export default function CompanyAccountPage() {
  const [company, setCompany] = useState({
    img: "",
    name: "اسم الشركة",
    specialty: "تخصص الشركة",
    description: "وصف الشركة يظهر هنا ويمكن تعديله.",
    phone: "0599999999",
    address: "العنوان هنا",
    commercialNumber: "123456789",
  });

  const [edit, setEdit] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCompany({ ...company, img: URL.createObjectURL(file) });
    }
  };

  const handleSave = () => {
    setEdit(false);
    // هنا يمكنك إرسال البيانات للباك اند
  };

  const isMobile = useMediaQuery("(max-width:1658px)");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        py: 4,
        px: { xs: 0.5, md: 2 },
        fontFamily: "Cairo, system-ui, sans-serif",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: { xs: 0.5, md: 4 },
      }}
    >
      {/* زر الهامبرغر في الشاشات الصغيرة */}
      {isMobile && (
        <IconButton
          sx={{
            position: "fixed",
            top: 24,
            right: 24,
            zIndex: 1300,
            bgcolor: "#317B74",
            color: "#fff",
            "&:hover": { bgcolor: "#245e5a" },
          }}
          onClick={() => setSidebarOpen(true)}
        >
          <MenuIcon fontSize="large" />
        </IconButton>
      )}

      {/* السايدبار في الشاشات الكبيرة فقط */}
      {!isMobile && (
        <Box
          sx={{
            flex: "0 0 220px",
            maxWidth: 240,
            minWidth: 180,
            mr: 0,
            position: "sticky",
            top: 32,
            height: "fit-content",
          }}
        >
          <Sidebar />
        </Box>
      )}

      {/* Drawer للسايدبار في الشاشات الصغيرة */}
      <Drawer
        anchor="right"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            bgcolor: "#fff",
            borderRadius: 0,
            boxShadow: 3,
          },
        }}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </Drawer>

      {/* محتوى الصفحة الرئيسية */}
      <Box
        sx={{
          flex: "1 1 0",
          maxWidth: 900, // كبر عرض الكارد
          minWidth: { xs: "100%", md: "0" },
          mx: "auto",
        }}
      >
        <Box
          sx={{
            bgcolor: "#fff",
            borderRadius: 4,
            boxShadow: "0 4px 24px #1C837933",
            p: { xs: 2, md: 6 }, // كبر الحواف الداخلية
            fontFamily: "Cairo, sans-serif",
            mt: 2,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
            <Avatar
              src={company.img}
              sx={{
                width: 140, // كبر الصورة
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
                sx={{ mb: 2, fontFamily: "Cairo", fontWeight: 700, color: "#1C8379", borderColor: "#1C8379" }}
              >
                تعديل الصورة
                <input type="file" hidden accept="image/*" onChange={handleImageChange} />
              </Button>
            )}
            <Typography variant="h5" fontWeight={900} color="#317B74" sx={{ mb: 1 }}>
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
                onChange={e => setCompany({ ...company, description: e.target.value })}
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
                onChange={e => setCompany({ ...company, phone: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.phone}</Typography>
            )}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              العنوان:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                value={company.address}
                onChange={e => setCompany({ ...company, address: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.address}</Typography>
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
                onChange={e => setCompany({ ...company, commercialNumber: e.target.value })}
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
              >
                حفظ التعديلات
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
    </Box>
  );
}