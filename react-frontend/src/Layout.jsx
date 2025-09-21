import Sidebar from "./pages/Company/Sidebar";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";

export default function Layout() {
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
        justifyContent: "flex-start", // بدل center
        alignItems: "flex-start",
        gap: { xs: 0.5, md: 1 }, // قلل المسافة بين السايدبار والمحتوى
      }}
    >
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
      <Box sx={{ flex: "1 1 0", maxWidth: 1250, mx: 0 }}>
        <Outlet />
      </Box>
    </Box>
  );
}