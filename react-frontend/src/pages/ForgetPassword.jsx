// frontend/src/pages/ForgetPassword.jsx
import React, { useEffect } from "react";
import {
  Box,
  Stack,
  TextField,
  Typography,
  Button,
  Link,
  useTheme,
  useMediaQuery,
} from "@mui/material";

/** الشق الأيسر (الصورة والزخارف والنص الترويجي) — يظهر فقط على الشاشات الكبيرة */
const LeftPromoPanel = () => {
  return (
    <Box
      sx={{
        display: { xs: "none", md: "none", lg: "block" },
        width: 704,
        height: 880,
        backgroundColor: "#317B74",
        borderRadius: "25px",
        ml: { lg: "60px" },
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* خلفية اللابتوب */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/images/labtob.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: 1,
        }}
      />

      {/* زخارف شفافة */}
      <Box
        component="img"
        src="/images/Intersect.png"
        alt=""
        sx={{
          position: "absolute",
          width: 426.62,
          height: 426.93,
          top: -107,
          left: 325,
          opacity: 0.1,
          zIndex: 2,
        }}
      />
      <Box
        component="img"
        src="/images/Union.png"
        alt=""
        sx={{
          position: "absolute",
          width: 414.21,
          height: 498.15,
          bottom: 0,
          left: 217,
          opacity: 0.1,
          zIndex: 2,
        }}
      />

      {/* نص ترويجي */}
      <Box
        sx={{
          position: "absolute",
          top: 64,
          left: 180,
          width: 420,
          height: 120,
          textAlign: "center",
          color: "#fff",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography fontSize={24} fontWeight={900} sx={{ lineHeight: 1 }}>
          انطلق نحو النمو، مستقبلك يبدأ هنا
        </Typography>
        <Typography fontSize={24} fontWeight={900} mt={5} sx={{ lineHeight: 1 }}>
          مع{" "}
          <Box component="span" sx={{ color: "#F9A825", fontSize: 48, fontWeight: 900 }}>
            تدرّب
          </Box>
        </Typography>
      </Box>
    </Box>
  );
};

const ForgetPassword = () => {
  useEffect(() => {
    document.title = "ForgetPassword";
  }, []);

  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));

  // أحجام اللوجو الموحّدة
  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;

  // لوجو كبير ثابت بالأعلى على الموبايل/تابلت
  const mobileHugeLogoPx = 320;
  const MOBILE_CONTENT_OFFSET = mobileHugeLogoPx + 80; // اضبطها لو حبيت

  return (
    <Box
      sx={{
        bgcolor: "#f5f5f5",
        minHeight: "100dvh",
        display: "flex",
        // يجعل بانل الصورة على اليسار في الشاشات الكبيرة
        flexDirection: { xs: "column", lg: "row-reverse" },
        alignItems: { xs: "flex-start", lg: "center" },
        justifyContent: { xs: "flex-start", lg: "center" },
        gap: { xs: 0, lg: 4 }, // مسافة بين العمودين
        fontFamily: "Cairo, sans-serif",
        overflow: "hidden",
        position: "relative",
        px: { lg: 0 },
      }}
    >
      {/* لوجو ثابت وكبير أعلى الصفحة على الموبايل/تابلت */}
      {isMdDown && (
        <Box
          sx={{
            position: "fixed",
            top: "calc(env(safe-area-inset-top) + 8px)",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <Box
            component="img"
            src="/images/logo.png"
            alt="Tadrab Logo"
            sx={{ width: mobileHugeLogoPx, height: mobileHugeLogoPx, objectFit: "contain" }}
          />
        </Box>
      )}

      {/* ⬅️ الشق الأيسر: استبدلنا القديم بهذا الكومبوننت */}
      <LeftPromoPanel />

      {/* الكونتينر الرئيسي */}
      <Box
        dir="rtl"
        sx={{
          width: { xs: 343, md: "100%" },
          maxWidth: { xs: 343, md: 536 },
          mx: "auto",
          mt: { xs: `${MOBILE_CONTENT_OFFSET}px`, md: 0 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: "32px", md: 3 },
        }}
      >
        {/* الهيدر */}
        <Stack alignItems="center" spacing={2} sx={{ width: "100%" }}>
          {!isMdDown && (
            <Box
              component="img"
              src="/images/logo.png"
              alt="Tadrab Logo"
              sx={{ width: logoPx, height: logoPx, objectFit: "contain" }}
            />
          )}
          <Typography
            fontSize={{ xs: 26, md: 30, lg: 32 }}
            fontWeight={800}
            color="#0C1629"
            sx={{ textAlign: "right", width: "100%" }}
          >
            هل نسيت كلمة المرور؟
          </Typography>
          <Typography
            fontSize={{ xs: 12, lg: 13 }}
            color="#888"
            fontWeight={400}
            sx={{ textAlign: "right", width: "100%" }}
          >
            لا تقلق، سنرسل لك تعليمات إعادة التعيين
          </Typography>
        </Stack>

        {/* النموذج + الزر + الرابط */}
        <Stack spacing={4} sx={{ width: "100%" }}>
          <Stack spacing={1}>
            <Typography color="#000000cc">البريد الإلكتروني:</Typography>
            <TextField
              fullWidth
              placeholder="أدخل بريدك الإلكتروني هنا"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#ECF1F6",
                  borderRadius: "15px",
                  height: 48,
                  fontFamily: "Cairo",
                  "& input": { textAlign: "center" },
                  "& fieldset": { border: "none" },
                },
              }}
            />
          </Stack>

          <Button
            fullWidth
            variant="contained"
            sx={{
              bgcolor: "#317B74",
              borderRadius: "15px",
              height: 48,
              fontWeight: 600,
              fontFamily: "Cairo",
              "&:hover": { bgcolor: "#2d6e69" },
            }}
          >
            إرسال
          </Button>

          <Typography align="center" fontSize={13} sx={{ color: "#888", mt: -1 }}>
            هل تذكرت كلمة المرور؟{" "}
            <Link href="#" underline="none" sx={{ color: "#317B74", fontWeight: 500 }}>
              تسجيل الدخول
            </Link>
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
};

export default ForgetPassword;
