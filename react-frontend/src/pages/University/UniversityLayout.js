import React from "react";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import UniversitySidebar from "./UniversitySidebar"; 

export default function UniversityLayout() {
  const isMobile = useMediaQuery("(max-width:900px)");

  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#E9F8F6",
        minHeight: "100vh",
        fontFamily: "Cairo, system-ui, sans-serif",
        display: "flex",
        flexDirection: "row",
      }}
    >
      
      {!isMobile && (
        <Box
          component="aside"
          sx={{
            width: 320,
            flexShrink: 0,
            position: "relative",
          }}
        >
          <UniversitySidebar />
        </Box>
      )}

      {/* 
        نعرض السايدبار كـ Drawer فقط في وضع الموبايل.
        هذا يضمن عدم وجود أي تداخل.
      */}
      {isMobile && <UniversitySidebar mode="overlay" />}

      {/* حاوية المحتوى الرئيسية */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 4,
          px: { xs: 2, sm: 3, md: 4 },
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          marginRight: isMobile ? 0 : 0, // المحتوى لا يحتاج margin لأن السايدبار fixed
        }}
      >
        {/* 
          الحاوية الداخلية للمحتوى.
          - maxWidth يمنع المحتوى من أن يصبح عريضاً جداً.
        */}
        <Box sx={{ maxWidth: '1250px', width: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}