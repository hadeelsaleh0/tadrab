// frontend/src/pages/ResetPasswordPage.jsx
import React, { useEffect } from "react";
import {
  Box, Stack, TextField, Typography, Button,
  useMediaQuery, useTheme,
  Alert, // أضف هذا
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const ResetPasswordPage = () => {
  useEffect(() => {
    document.title = "تعيين كلمة مرور جديدة";
  }, []);

  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));
  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;
  const fieldH = isSmDown ? 40 : 48;

  const { search } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const emailFromLink = params.get("email") || "";

  const [errors, setErrors] = React.useState({});
  const [success, setSuccess] = React.useState("");
  const [serverError, setServerError] = React.useState(""); // أضف هذا

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");
    setServerError("");
    const fd = new FormData(e.currentTarget);
    const password = fd.get("password") || "";
    const password_confirmation = fd.get("password_confirmation") || "";
    const email = fd.get("email") || emailFromLink || "";
    const code = params.get("code") || "";

    let newErrors = {};
    if (!password) {
      newErrors.password = "يرجى إدخال كلمة المرور";
    } else if (password.length < 8) {
      newErrors.password = "كلمة المرور يجب أن تكون 8 أحرف أو أكثر";
    }
    if (!password_confirmation) {
      newErrors.password_confirmation = "يرجى تأكيد كلمة المرور";
    } else if (password && password !== password_confirmation) {
      newErrors.password_confirmation = "كلمتا المرور غير متطابقتين";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = { email, code, password, password_confirmation };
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
      // إذا الخطأ عام (مثل الكود غير صحيح) ضعه في serverError وليس errors.password
      if (data.message && (data.message.includes("الكود") || data.message.includes("رمز"))) {
        setServerError(data.message);
      } else {
        setErrors({ password: data.message || "فشل تغيير كلمة المرور. تأكد من صحة البيانات." });
      }
    }
  };

  const filledInputSx = {
    "& .MuiFilledInput-root": {
      bgcolor: "#ECF1F6",
      borderRadius: "15px",
      height: 48,
      p: 0,
      boxShadow: "none",
    },
    "& .MuiFilledInput-input": {
      textAlign: "right",
      padding: "0 16px",
      lineHeight: "48px",
      fontFamily: "Cairo",
      fontSize: "16px",
      fontWeight: 500,
    },
    "& .MuiFilledInput-input::placeholder": { textAlign: "right" },
    "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
      borderBottom: "none",
    },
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
            {/* رسالة النجاح باللون الأخضر */}
            {success && (
              <Alert severity="success" sx={{ fontFamily: "Cairo", mb: 1 }}>
                {success}
              </Alert>
            )}
            {/* رسالة الخطأ العامة (الكود غير صحيح) */}
            {serverError && (
              <Alert severity="error" sx={{ fontFamily: "Cairo", mb: 1 }}>
                {serverError}
              </Alert>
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
                error={!!errors.password}
                helperText={errors.password}
                sx={{
                  "& .MuiFilledInput-root": {
                    bgcolor: "#ECF1F6",
                    borderRadius: "15px",
                    height: 48,
                    p: 0,
                    boxShadow: "none",
                    border: !!errors.password ? "1.5px solid #d32f2f" : "none",
                    transition: "border 0.2s",
                  },
                  "& .MuiFilledInput-input": {
                    textAlign: "right",
                    padding: "0 16px",
                    lineHeight: "48px",
                    fontFamily: "Cairo",
                    fontSize: "16px",
                    fontWeight: 500,
                  },
                  "& .MuiFilledInput-input::placeholder": { textAlign: "right" },
                  "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
                    borderBottom: "none",
                  },
                }}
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
                error={!!errors.password_confirmation}
                helperText={errors.password_confirmation}
                sx={{
                  "& .MuiFilledInput-root": {
                    bgcolor: "#ECF1F6",
                    borderRadius: "15px",
                    height: 48,
                    p: 0,
                    boxShadow: "none",
                    border: !!errors.password_confirmation ? "1.5px solid #d32f2f" : "none",
                    transition: "border 0.2s",
                  },
                  "& .MuiFilledInput-input": {
                    textAlign: "right",
                    padding: "0 16px",
                    lineHeight: "48px",
                    fontFamily: "Cairo",
                    fontSize: "16px",
                    fontWeight: 500,
                  },
                  "& .MuiFilledInput-input::placeholder": { textAlign: "right" },
                  "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
                    borderBottom: "none",
                  },
                }}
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
