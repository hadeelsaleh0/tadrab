import React from "react";
import { Link } from "react-router-dom";
import Card from "@mui/material/Card";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import useMediaQuery from "@mui/material/useMediaQuery";

export default function Sidebar({ onClose }) {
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
        اسم الشركة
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