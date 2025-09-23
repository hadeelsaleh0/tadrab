import React from "react";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import Sidebar from "./Sidebar"; 

export default function Layout() {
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
        overflowY: 'hidden',
      }}
    >
      
      {!isMobile && (
        <Box
          component="aside" // استخدام aside أفضل من ناحية المعنى
          sx={{
            width: 320,      // عرض ثابت
            flexShrink: 0,  // لا تسمح له بالانكماش
          }}
        >
          <Sidebar />
        </Box>
      )}

      {/* 
        نعرض السايدبار كـ Drawer فقط في وضع الموبايل.
        هذا يضمن عدم وجود أي تداخل.
      */}
      {isMobile && <Sidebar />}

      {/* حاوية المحتوى الرئيسية */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 4,
          px: { xs: 2, sm: 3, md: 4 },
          width: '100%',
          overflowX: 'auto',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* 
          الحاوية الداخلية للمحتوى.
          - maxWidth يمنع المحتوى من أن يصبح عريضاً جداً.
          - لم نعد بحاجة لـ mx: 'auto' أو أي هوامش معقدة.
        */}
        <Box sx={{ maxWidth: '1250px', width: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
