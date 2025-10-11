import React from "react";
import { Box, Typography, Card, CardContent, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SchoolIcon from "@mui/icons-material/School";
import BusinessIcon from "@mui/icons-material/Business";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        bgcolor: "#E9F8F6",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Cairo, system-ui, sans-serif",
        p: 3,
      }}
      dir="rtl"
    >
      <Box sx={{ maxWidth: 800, width: "100%" }}>
        {/* العنوان الرئيسي */}
        <Typography
          variant="h3"
          sx={{
            fontFamily: "Cairo",
            fontWeight: 900,
            color: "#1C8379",
            textAlign: "center",
            mb: 2,
          }}
        >
          منصة التدريب
        </Typography>
        
        <Typography
          variant="h6"
          sx={{
            fontFamily: "Cairo",
            color: "#666",
            textAlign: "center",
            mb: 6,
          }}
        >
          اختر نوع المستخدم للدخول إلى النظام
        </Typography>

        {/* بطاقات الاختيار */}
        <Grid container spacing={4} justifyContent="center">
          {/* بطاقة الطلاب */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: "0 4px 24px #1C837933",
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
                border: "2px solid #E0E0E0",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 8px 32px #1C837955",
                  border: "2px solid #1C8379",
                },
              }}
              onClick={() => navigate("/student/opportunities")}
            >
              <CardContent sx={{ p: 4, textAlign: "center" }}>
                <SchoolIcon
                  sx={{
                    fontSize: 80,
                    color: "#1C8379",
                    mb: 2,
                  }}
                />
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: "Cairo",
                    fontWeight: 700,
                    color: "#1C8379",
                    mb: 2,
                  }}
                >
                  الطلاب
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "Cairo",
                    color: "#666",
                    mb: 3,
                    lineHeight: 1.8,
                  }}
                >
                  تصفح فرص التدريب المتاحة، تقدم بطلباتك، وتابع حالة التقديم
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#1C8379",
                    color: "#fff",
                    fontFamily: "Cairo",
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    "&:hover": { bgcolor: "#15645d" },
                  }}
                >
                  دخول كطالب
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* بطاقة الجامعة */}
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                borderRadius: 4,
                boxShadow: "0 4px 24px #1C837933",
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
                border: "2px solid #E0E0E0",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 8px 32px #1C837955",
                  border: "2px solid #1C8379",
                },
              }}
              onClick={() => navigate("/university/requests")}
            >
              <CardContent sx={{ p: 4, textAlign: "center" }}>
                <BusinessIcon
                  sx={{
                    fontSize: 80,
                    color: "#1C8379",
                    mb: 2,
                  }}
                />
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: "Cairo",
                    fontWeight: 700,
                    color: "#1C8379",
                    mb: 2,
                  }}
                >
                  الجامعة
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "Cairo",
                    color: "#666",
                    mb: 3,
                    lineHeight: 1.8,
                  }}
                >
                  إدارة طلبات الطلاب، متابعة حالة التدريب، وعرض الطلاب المتميزين
                </Typography>
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#1C8379",
                    color: "#fff",
                    fontFamily: "Cairo",
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    "&:hover": { bgcolor: "#15645d" },
                  }}
                >
                  دخول كجامعة
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* روابط سريعة */}
        <Box sx={{ textAlign: "center", mt: 6 }}>
          <Typography
            variant="body2"
            sx={{
              fontFamily: "Cairo",
              color: "#666",
              mb: 2,
            }}
          >
            روابط سريعة:
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              variant="outlined"
              onClick={() => navigate("/student/opportunities")}
              sx={{
                fontFamily: "Cairo",
                color: "#1C8379",
                borderColor: "#1C8379",
                "&:hover": {
                  bgcolor: "#1C837911",
                  borderColor: "#1C8379",
                },
              }}
            >
              فرص التدريب
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate("/university/requests")}
              sx={{
                fontFamily: "Cairo",
                color: "#1C8379",
                borderColor: "#1C8379",
                "&:hover": {
                  bgcolor: "#1C837911",
                  borderColor: "#1C8379",
                },
              }}
            >
              إدارة الطلبات
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate("/login")}
              sx={{
                fontFamily: "Cairo",
                color: "#1C8379",
                borderColor: "#1C8379",
                "&:hover": {
                  bgcolor: "#1C837911",
                  borderColor: "#1C8379",
                },
              }}
            >
              تسجيل الدخول
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}