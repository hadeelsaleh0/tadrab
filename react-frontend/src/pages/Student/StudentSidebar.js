import React, { useEffect, useState } from "react";
import {
  Card, Avatar, Typography, Box, Button,
  IconButton, Drawer, useMediaQuery,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions // ← إضافة
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate, useLocation } from "react-router-dom";

export default function StudentSidebar({ mode = "auto", current = "browse", onPageChange }) {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false); // ← إضافة state
  const [studentName] = useState("اسم الطالب");
  const [studentImage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    // جلب بيانات الطالب من API (مؤقتاً معطل)
    // fetch("/api/student/profile", {
    //   headers: {
    //     "Authorization": "Bearer " + localStorage.getItem("token"),
    //     "Content-Type": "application/json",
    //   },
    // })
    //   .then(res => res.json())
    //   .then(data => {
    //     setStudentName(data.name || "");
    //     setStudentImage(data.img || "");
    //   })
    //   .catch(error => console.error("Error fetching student data:", error));
  }, []);
 
  const isOverlay = mode === "overlay" || (mode === "auto" && isMobile);

  const links = [
    { key: "browse", label: "تصفح الفرص", path: "/student/opportunities" },
    { key: "requests", label: "طلباتي", path: "/student/requests" },
    { key: "top", label: "المتميزون", path: "/student/distinguished" },
    { key: "account", label: "حسابي", path: "/student/account" },
  ];

  const handleLinkClick = (key, path) => {
    if (onPageChange) {
      onPageChange(key);
    }
    if (path) {
      navigate(path);
    }
    if (isOverlay) {
      setDrawerOpen(false);
    }
  };

  // ← تحديث دالة الـ logout مع Dialog
  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = async () => {
    setLogoutDialogOpen(false);
    
    try {
      const token = localStorage.getItem('token');
      
      // محاولة تسجيل الخروج من السيرفر
      if (token) {
        const response = await fetch('http://127.0.0.1:8000/api/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          console.log('تم تسجيل الخروج من السيرفر بنجاح');
        }
      }
      
      // مسح البيانات من localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userData');
      
      // إعادة توجيه للصفحة الرئيسية
      window.location.href = '/login';
      
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
      
      // حتى لو فشل الاتصال، امسح البيانات المحلية
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userData');
      window.location.href = '/login';
    }
  };

  const handleLogoutCancel = () => {
    setLogoutDialogOpen(false);
  };

  // This is the actual content of the sidebar
  const sidebarContent = (
    <Card
      sx={{
        borderRadius: isOverlay ? 4 : 0,
        width: 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxSizing: "border-box",
        py: 4,
        px: 0,
        m: 0,
        zIndex: 1200,
        bgcolor: "#1C8379",
        boxShadow: "0 4px 24px #1C837933",
        minHeight: "100vh",
        position: isOverlay ? "relative" : "fixed",
        top: 0,
        right: 0,
      }}
    >
      {isOverlay && (
        <IconButton
          sx={{ position: "absolute", top: 12, left: 12 }}
          onClick={() => setDrawerOpen(false)}
          aria-label="close menu"
        >
          <CloseIcon />
        </IconButton>
      )}

      <Avatar
        src={studentImage}
        sx={{ 
          width: 70, 
          height: 70, 
          bgcolor: "#E5E7EB", 
          mx: "auto", 
          boxShadow: "0 2px 8px #317B7444",
          border: "2px solid #fff"
        }}
      />
      <Typography
        variant="body1"
        color="#fff"
        sx={{ textAlign: "center", width: "100%", fontFamily: "Cairo", fontWeight: 900, fontSize: 28, letterSpacing: "1px", mt: 2 }}
      >
        {studentName}
      </Typography>

      <Box sx={{ width: "100%", mt: 4, px: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {links.map((link) => (
          <Button
            key={link.key}
            onClick={() => handleLinkClick(link.key, link.path)}
            sx={{
              py: 1.5,
              fontWeight: 700,
              fontFamily: "Cairo",
              borderRadius: 2,
              textAlign: "center",
              bgcolor: location.pathname === link.path ? "#fff" : "#E9F8F6",
              color: location.pathname === link.path ? "#1C8379" : "#1C8379",
              boxShadow: '0 1px 4px #fff3',
              transition: "all 0.2s",
              "&:hover": { bgcolor: "#fff", color: "#1C8379" },
              textTransform: "none",
            }}
          >
            {link.label}
          </Button>
        ))}
      </Box>
      <Box sx={{ width: "100%", mt: 6, display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          onClick={handleLogoutClick} // ← استخدام الدالة الجديدة
          sx={{
            borderRadius: 3, fontWeight: 900, width: "80%", fontFamily: "Cairo", fontSize: 20,
            bgcolor: "#E9F8F6", boxShadow: "0 2px 8px #1C837944", py: 2,
            color: "#1C8379", "&:hover": { bgcolor: "#fff", color: "#1C8379" },
            mt: 0,
            textTransform: "none",
          }}
        >
          تسجيل الخروج
        </Button>
      </Box>
    </Card>
  );

  // If it's an overlay, return the hamburger icon and the Drawer
  if (isOverlay) {
    return (
      <>
        <IconButton
          sx={{
            position: "fixed", top: 20, right: 20, zIndex: 1300,
            bgcolor: "#1C8379", color: "#fff", "&:hover": { bgcolor: "#15645d" },
          }}
          onClick={() => setDrawerOpen(true)}
          aria-label="open menu"
        >
          <MenuIcon />
        </IconButton>
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          PaperProps={{ sx: { bgcolor: "transparent", boxShadow: "none" } }}
        >
          {sidebarContent}
        </Drawer>
        
        {/* ← Dialog للتأكيد */}
        <Dialog 
          open={logoutDialogOpen} 
          onClose={handleLogoutCancel}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              boxShadow: "0 8px 32px rgba(28, 131, 121, 0.2)"
            }
          }}
        >
          <DialogTitle 
            sx={{ 
              fontFamily: "Cairo", 
              fontWeight: 700, 
              color: "#1C8379",
              textAlign: "center",
              fontSize: "24px",
              pb: 2
            }}
          >
            🚪 تسجيل الخروج
          </DialogTitle>
          
          <DialogContent sx={{ textAlign: "center", py: 3 }}>
            <DialogContentText
              sx={{ 
                fontFamily: "Cairo", 
                fontSize: "18px",
                color: "#333",
                fontWeight: 500
              }}
            >
              هل أنت متأكد من تسجيل الخروج من حسابك؟
            </DialogContentText>
          </DialogContent>
          
          <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 3 }}>
            <Button 
              onClick={handleLogoutCancel}
              sx={{ 
                fontFamily: "Cairo", 
                color: "#666",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 3
              }}
            >
              إلغاء
            </Button>
            <Button 
              onClick={handleLogoutConfirm}
              variant="contained"
              sx={{ 
                fontFamily: "Cairo", 
                bgcolor: "#1C8379",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 3,
                "&:hover": { bgcolor: "#15645d" }
              }}
            >
              تأكيد الخروج
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  }

  // If it's static (desktop), return the sidebar content directly
  return (
    <>
      {sidebarContent}
      
      {/* ← Dialog للتأكيد */}
      <Dialog 
        open={logoutDialogOpen} 
        onClose={handleLogoutCancel}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            boxShadow: "0 8px 32px rgba(28, 131, 121, 0.2)"
          }
        }}
      >
        <DialogTitle 
          sx={{ 
            fontFamily: "Cairo", 
            fontWeight: 700, 
            color: "#1C8379",
            textAlign: "center",
            fontSize: "24px",
            pb: 2
          }}
        >
          🚪 تسجيل الخروج
        </DialogTitle>
        
        <DialogContent sx={{ textAlign: "center", py: 3 }}>
          <DialogContentText
            sx={{ 
              fontFamily: "Cairo", 
              fontSize: "18px",
              color: "#333",
              fontWeight: 500
            }}
          >
            هل أنت متأكد من تسجيل الخروج من حسابك؟
          </DialogContentText>
        </DialogContent>
        
        <DialogActions sx={{ justifyContent: "center", gap: 2, pb: 3 }}>
          <Button 
            onClick={handleLogoutCancel}
            sx={{ 
              fontFamily: "Cairo", 
              color: "#666",
              fontWeight: 600,
              px: 4,
              py: 1.5,
              borderRadius: 3
            }}
          >
            إلغاء
          </Button>
          <Button 
            onClick={handleLogoutConfirm}
            variant="contained"
            sx={{ 
              fontFamily: "Cairo", 
              bgcolor: "#1C8379",
              fontWeight: 600,
              px: 4,
              py: 1.5,
              borderRadius: 3,
              "&:hover": { bgcolor: "#15645d" }
            }}
          >
            تأكيد الخروج
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}