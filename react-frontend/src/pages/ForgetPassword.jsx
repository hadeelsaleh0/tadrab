// frontend/src/pages/ForgetPassword.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import { Link as RouterLink } from "react-router-dom";

const LeftPromoPanel = () => (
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
    <Box component="img" src="/images/Intersect.png" alt=""
      sx={{ position:"absolute", width:426.62, height:426.93, top:-107, left:325, opacity:.1, zIndex:2 }}/>
    <Box component="img" src="/images/Union.png" alt=""
      sx={{ position:"absolute", width:414.21, height:498.15, bottom:0, left:217, opacity:.1, zIndex:2 }}/>
    <Box
      sx={{
        position: "absolute", top: 64, left: 180, width: 420, height: 120,
        textAlign: "center", color: "#fff", zIndex: 3, display: "flex",
        flexDirection: "column", justifyContent: "center", alignItems: "center",
      }}
    >
      <Typography fontSize={24} fontWeight={900} sx={{ lineHeight: 1 }}>
        انطلق نحو النمو، مستقبلك يبدأ هنا
      </Typography>
      <Typography fontSize={24} fontWeight={900} mt={5} sx={{ lineHeight: 1 }}>
        مع <Box component="span" sx={{ color:"#F9A825", fontSize:48, fontWeight:900 }}>تدرّب</Box>
      </Typography>
    </Box>
  </Box>
);

const ForgetPassword = () => {
  useEffect(() => { document.title = "ForgetPassword"; }, []);
  const navigate = useNavigate();

  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));

  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;
  const mobileHugeLogoPx = 320;
  const MOBILE_CONTENT_OFFSET = mobileHugeLogoPx + 80;


  const fieldH = isSmDown ? 46 : 52;


  const rtlFieldSx = {
    // خلفية والكبسولة
    "& .MuiInputBase-root": {
      backgroundColor: "#ECF1F6",
      borderRadius: "15px",
      height: fieldH,
      p: 0,
    },
   
    "& .MuiOutlinedInput-notchedOutline": { border: "none" },
    "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": { borderBottom: "none" },

  
    "& .MuiInputBase-input": {
      padding: "0 16px",
      height: fieldH,
      lineHeight: `${fieldH}px`,
      fontFamily: "Cairo",
      fontSize: isSmDown ? 15 : 16,
      fontWeight: 500,
      direction: "rtl",
      textAlign: "right !important",                
    },
    "& .MuiInputBase-input::placeholder": {
      textAlign: "right !important",                
    },
  };

  const [serverError, setServerError] = React.useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    const fd = new FormData(e.currentTarget);

    const email = (fd.get("email") || "").toString();
    console.log("EMAIL SENT:", email);

    // Send request to backend
    const res = await fetch("/api/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ email }),
    });

    // Log status and response for debugging
    const responseText = await res.clone().text();
    console.log("[FORGOT] status:", res.status);
    console.log("[FORGOT] response:", responseText);

    // تحقق أن الاستجابة JSON وليست HTML
    let isJson = false;
    let data = null;
    try {
      data = JSON.parse(responseText);
      isJson = true;
    } catch {
      isJson = false;
    }

    if (res.ok && isJson) {
      // Success: go to verify-code page
      navigate("/verify-code?email=" + encodeURIComponent(email));
    } else {
      // Handle error (show message to user)
      if (isJson) {
        // إذا كان هناك رسالة خطأ في errors.email
        if (data && data.errors && data.errors.email && data.errors.email.length > 0) {
          // ترجمة رسائل الخطأ الشائعة للغة العربية
          let msg = data.errors.email[0];
          if (msg === "The selected email is invalid.") {
            msg = "البريد الإلكتروني غير صحيح";
          } else if (msg === "The email field must be a valid email address.") {
            msg = "يرجى إدخال بريد إلكتروني صحيح";
          }
          setServerError(msg);
        } else if (data.message) {
          setServerError(data.message);
        } else {
          setServerError("فشل إرسال الكود. تأكد من صحة البريد الإلكتروني وحاول مرة أخرى.");
        }
      } else {
        setServerError("فشل إرسال الكود. هناك مشكلة في الاتصال بالسيرفر أو إعدادات الشبكة.");
      }
    }
  };

  return (
    <Box
      sx={{
        bgcolor: "#f5f5f5",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: { xs: "column", lg: "row-reverse" },
        alignItems: { xs: "flex-start", lg: "center" },
        justifyContent: { xs: "flex-start", lg: "center" },
        gap: { xs: 0, lg: 4 },
        fontFamily: "Cairo, sans-serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
     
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
          <Box component="img" src="/images/logo.png" alt="Tadrab Logo"
               sx={{ width: mobileHugeLogoPx, height: mobileHugeLogoPx, objectFit: "contain" }}/>
        </Box>
      )}

      <LeftPromoPanel />

      {/* المحتوى الرئيسي */}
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
        {/* العنوان */}
        <Stack alignItems="center" spacing={2} sx={{ width: "100%" }}>
          {!isMdDown && (
            <Box component="img" src="/images/logo.png" alt="Tadrab Logo"
                 sx={{ width: logoPx, height: logoPx, objectFit: "contain" }}/>
          )}
          <Typography fontSize={{ xs: 26, md: 30, lg: 32 }} fontWeight={800} color="#0C1629"
            sx={{ textAlign: "right", width: "100%" }}>
            هل نسيت كلمة المرور؟
          </Typography>
          <Typography fontSize={{ xs: 12, lg: 13 }} color="#888" fontWeight={400}
            sx={{ textAlign: "right", width: "100%" }}>
            لا تقلق، سنرسل لك تعليمات إعادة التعيين
          </Typography>
        </Stack>

        
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }}>
          {serverError && (
            <Box sx={{ mb: 2 }}>
              <Typography color="error" fontWeight={600} fontSize={15} sx={{ textAlign: "right", direction: "rtl" }}>{serverError}</Typography>
            </Box>
          )}
          <Stack spacing={4} sx={{ width: "100%" }}>
            <Stack spacing={1.5}>
              <Typography
                color="#000000cc"
                sx={{ fontFamily: "Cairo", fontSize: isSmDown ? 16 : 18, textAlign: "right", width: "100%" }}
              >
                البريد الإلكتروني:
              </Typography>

             
              <TextField
                name="email"
                type="email"
                variant="filled"                   
                placeholder="أدخل بريدك الإلكتروني هنا"
                autoComplete="email"
                required
                fullWidth
                InputProps={{ disableUnderline: true }}
                inputProps={{ dir: "rtl" }}
                sx={rtlFieldSx}
              />
            </Stack>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                bgcolor: "#317B74",
                borderRadius: "15px",
                height: fieldH,
                fontWeight: 700,
                fontSize: isSmDown ? 16 : 18,
                fontFamily: "Cairo",
                letterSpacing: "0.3px",
                "&:hover": { bgcolor: "#2d6e69" },
              }}
            >
              إرسال
            </Button>

            <Typography align="center" fontSize={13} sx={{ color: "#888", mt: -1, fontFamily: "Cairo" }}>
              هل تذكرت كلمة المرور؟{" "}
              <Link component={RouterLink} to="/login" underline="none"
                    sx={{ color: "#317B74", fontWeight: 600, fontFamily: "Cairo" }}>
                تسجيل الدخول
              </Link>
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default ForgetPassword;
