// frontend/src/pages/ResetPasswordPage.jsx
import React from "react";
import {
  Box, Stack, TextField, Typography, Button,
  useMediaQuery, useTheme,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const ResetPasswordPage = () => {
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));
  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;
  const fieldH = isSmDown ? 40 : 48;

  // لجلب توكن إعادة التعيين إن لزم (Laravel يحتاج token + email عادة)
  const { search } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const token = params.get("token") || "";   // عدّل لو التوكن يأتي بطريقة مختلفة
  const emailFromLink = params.get("email") || "";

  const filledInputSx = {
    "& .MuiFilledInput-root": {
      bgcolor: "#ECF1F6",
      borderRadius: "15px",
      height: fieldH,
      p: 0,
    },
    "& .MuiFilledInput-input": {
      textAlign: "center",                 // ⬅️ سنترة النص والـ placeholder
      padding: "0 16px",
      lineHeight: `${fieldH}px`,
      fontFamily: "Cairo",
      fontSize: isSmDown ? "14px" : "16px",
      fontWeight: 500,
    },
    "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
      borderBottom: "none",
    },
  };

  // حالة لرسالة الخطأ
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const fd = new FormData(e.currentTarget);
    const password = fd.get("password") || "";
    const password_confirmation = fd.get("password_confirmation") || "";
    const email = fd.get("email") || emailFromLink || "";
    const code = params.get("code") || "";

    if (password.length < 8) {
      setError("كلمة المرور يجب أن تكون 8 أحرف أو أكثر");
      return;
    }
    if (password !== password_confirmation) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    const payload = { email, code, password, password_confirmation };
    // إرسال الطلب إلى الباكند
    const res = await fetch("/api/reset-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setSuccess("تم تغيير كلمة المرور بنجاح! سيتم تحويلك لتسجيل الدخول.");
      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } else {
      const data = await res.json();
      setError(data.message || "فشل تغيير كلمة المرور. تأكد من صحة البيانات.");
    }
  };

  return (
    <Box sx={{
      width: "100vw", minHeight: "100vh", display: "flex",
      fontFamily: "Cairo, sans-serif", backgroundColor: "#f5f5f5", overflow: "hidden",
      flexDirection: { xs: "column", lg: "row-reverse" },
      alignItems: { xs: "flex-start", lg: "center" },
      justifyContent: { xs: "flex-start", md: "flex-start", lg: "center" },
      px: { xs: 2, md: 3 }, gap: { xs: 0, lg: 4 },
    }}>
      {isMdDown && (
        <Box sx={{ width: "100%", display: "flex", justifyContent: "center", mt: 0 }}>
          <Box component="img" src="/images/logo.png" alt="Tadrab Logo"
               sx={{ width: logoPx, height: logoPx, objectFit: "contain" }} />
        </Box>
      )}

      {isLgUp && (
        <Box sx={{
          width: 704, height: 880, backgroundColor: "#317B74", borderRadius: "25px",
          position: "relative", overflow: "hidden", flexShrink: 0, ml: { lg: "0px" },
        }}>
          <Box sx={{
            position: "absolute", inset: 0, backgroundImage: "url('/images/labtob.png')",
            backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", zIndex: 1,
          }} />
          <Box component="img" src="/images/Intersect.png" alt=""
               sx={{ position: "absolute", width: 426.62, height: 426.93, top: -107, left: 325, opacity: 0.1, zIndex: 2 }} />
          <Box component="img" src="/images/Union.png" alt=""
               sx={{ position: "absolute", width: 414.21, height: 498.15, bottom: 0, left: 217, opacity: 0.1, zIndex: 2 }} />
          <Box sx={{
            position: "absolute", top: 64, left: 180, width: 420, height: 120, textAlign: "center",
            color: "#fff", zIndex: 3, display: "flex", flexDirection: "column",
            justifyContent: "center", alignItems: "center",
          }}>
            <Typography fontSize={24} fontWeight={900} sx={{ lineHeight: 1 }}>
              انطلق نحو النمو، مستقبلك يبدأ هنا
            </Typography>
            <Typography fontSize={24} fontWeight={900} mt={5} sx={{ lineHeight: 1 }}>
              مع <Box component="span" sx={{ color: "#F9A825", fontSize: 48, fontWeight: 900 }}>تدرّب</Box>
            </Typography>
          </Box>
        </Box>
      )}

      {/* الشق الأيمن - الفورم */}
      <Box dir="rtl" sx={{
        width: "100%", maxWidth: 536, mx: { xs: "auto", lg: 0 },
        pt: { xs: 0, md: 6, lg: 0 }, mt: { xs: 3, sm: 4, md: 0 },
        display: "flex", flexDirection: "column", alignItems: "center",
      }}>
        <Stack alignItems="center" spacing={0.5} mb={2}>
          {!isMdDown && (
            <Box component="img" src="/images/logo.png" alt="Tadrab Logo"
                 sx={{ width: logoPx, height: logoPx, objectFit: "contain", mb: 1 }} />
          )}
          <Typography fontSize={{ xs: 24, md: 28, lg: 30 }} fontWeight={800} color="#0C1629" textAlign="center">
            تعيين كلمة مرور جديدة
          </Typography>
          <Typography fontSize={{ xs: 12, lg: 13 }} color="#888" textAlign="center">
            يجب أن تكون 8 أحرف على الأقل
          </Typography>
        </Stack>

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }}>
          <Stack spacing={0} width="100%">
            {error && (
              <Typography color="error" fontWeight={600} fontSize={15} sx={{ textAlign: "right", direction: "rtl", mb: 1 }}>{error}</Typography>
            )}
            {success && (
              <Typography color="primary" fontWeight={600} fontSize={15} sx={{ textAlign: "right", direction: "rtl", mb: 1 }}>{success}</Typography>
            )}
            {/* بريد اختياري (لو بيجي من الرابط خلّيه hidden أو احذفه إن ما لزم) */}
            {emailFromLink && (
              <input type="hidden" name="email" value={emailFromLink} />
            )}

            {/* كلمة المرور */}
            <Stack spacing={{ xs: 2, sm: 2.5, md: 2 }}>
              <Typography color="#000000cc" sx={{ fontSize: isSmDown ? "14px" : "16px" }}>
                كلمة المرور:
              </Typography>
              <TextField
                name="password"
                type="password"
                variant="filled"
                placeholder="أدخل كلمة المرور"
                fullWidth
                InputProps={{ disableUnderline: true }}
                sx={filledInputSx}
              />
            </Stack>

            <Box sx={{ height: { xs: 30, sm: 55, md: 55 } }} />

            {/* تأكيد كلمة المرور */}
            <Stack spacing={{ xs: 2, sm: 2.5, md: 2 }}>
              <Typography color="#000000cc" sx={{ fontSize: isSmDown ? "14px" : "16px" }}>
                تأكيد كلمة المرور:
              </Typography>
              <TextField
                name="password_confirmation"
                type="password"
                variant="filled"
                placeholder="أدخل كلمة مرور جديدة"
                fullWidth
                InputProps={{ disableUnderline: true }}
                sx={filledInputSx}
              />
            </Stack>

            <Box sx={{ height: { xs: 28, sm: 32, md: 32 } }} />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#317B74",
                borderRadius: "15px",
                height: fieldH,
                fontSize: isSmDown ? "14px" : "16px",
                fontWeight: 600,
                fontFamily: "Cairo",
                "&:hover": { backgroundColor: "#2d6e69" },
              }}
            >
              إعادة تعيين كلمة المرور
            </Button>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default ResetPasswordPage;
