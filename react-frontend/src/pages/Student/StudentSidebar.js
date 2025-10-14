import React, { useEffect, useState } from "react";
import {
  Card, Avatar, Typography, Box, Button,
  IconButton, Drawer, useMediaQuery,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate, useLocation } from "react-router-dom";

export default function StudentSidebar({ mode = "auto", current = "browse", onPageChange }) {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [studentName, setStudentName] = useState("اسم الطالب"); // State للاسم
  const [studentImage, setStudentImage] = useState(""); // State للصورة
  const [loading, setLoading] = useState(true); // State للتحميل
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

  // جلب بيانات الطالب من API
  useEffect(() => {
    const fetchStudentProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        
        if (!token) {
          console.log("No token found");
          setLoading(false);
          return;
        }

        console.log('🔄 Fetching student profile for sidebar...');

        const response = await fetch("http://127.0.0.1:8000/api/student/profile", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json",
            "Content-Type": "application/json",
          },
        });

        console.log('📡 Sidebar API response status:', response.status);

        if (response.ok) {
          const data = await response.json();
          console.log('👤 Student profile data for sidebar:', data);
          
          // تحديث البيانات
          setStudentName(data.name || "اسم الطالب");
          setStudentImage(data.image_url || "");
          
          console.log('✅ Profile data updated in sidebar:', {
            name: data.name,
            image_url: data.image_url
          });
        } else {
          console.error("❌ Failed to fetch profile:", response.status);
          // الاحتفاظ بالقيم الافتراضية
        }
      } catch (error) {
        console.error("❌ Error fetching student profile:", error);
        // الاحتفاظ بالقيم الافتراضية
      } finally {
        setLoading(false);
      }
    };

    fetchStudentProfile();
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

  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };

  const handleLogoutConfirm = async () => {
    setLogoutDialogOpen(false);
    
    try {
      const token = localStorage.getItem('token');
      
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
      
      localStorage.removeItem('token');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userData');
      
      window.location.href = '/login';
      
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
      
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

      {/* الصورة الشخصية */}
      <Avatar
        src={studentImage}
        sx={{ 
          width: 70, 
          height: 70, 
          bgcolor: "#E5E7EB", 
          mx: "auto", 
          boxShadow: "0 2px 8px #317B7444",
          border: "2px solid #fff",
          fontSize: "28px",
          fontWeight: 700,
          color: "#1C8379"
        }}
      >
        {/* إذا لم تكن هناك صورة، اعرض الحرف الأول من الاسم */}
        {!studentImage && studentName ? studentName.charAt(0) : "ط"}
      </Avatar>

      {/* اسم الطالب */}
      <Typography
        variant="body1"
        color="#fff"
        sx={{ 
          textAlign: "center", 
          width: "100%", 
          fontFamily: "Cairo", 
          fontWeight: 900, 
          fontSize: 28, 
          letterSpacing: "1px", 
          mt: 2,
          // إضافة تأثير التحميل
          opacity: loading ? 0.7 : 1,
          transition: "opacity 0.3s ease"
        }}
      >
        {loading ? "جاري التحميل..." : studentName}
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
          onClick={handleLogoutClick}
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