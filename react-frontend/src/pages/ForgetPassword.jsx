// frontend/src/pages/ForgetPassword.jsx
import React, { useEffect } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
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

const XS_LABEL_TO_FIELD = 1;       
const XS_FIELD_TO_BUTTON = 2;      
const XS_BUTTON_TO_FOOTER = 1;     

const MD_LABEL_TO_FIELD = 1.5;      
const MD_FIELD_TO_BUTTON = 4;
const MD_BUTTON_TO_FOOTER = 1;

const LeftPromoPanel = () => (
  <Box
    sx={{
      display: { xs: "none", md: "block" },
      width: 704,
      height: 880,
      backgroundColor: "#317B74",
      borderRadius: "25px",
      position: "relative",
      overflow: "hidden",
      boxSizing: "border-box",
      mr: "32px",
      minWidth: 0,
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
      sx={{ position:"absolute", width:414.21, height:498.15, top:415, left:217, opacity:.1, zIndex:2 }}/>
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
        مع <Box component="span" sx={{ color:"#F9A825", fontSize:48, fontWeight:900 }}>تدرّب</Box>
      </Typography>
    </Box>
  </Box>
);

const ForgetPassword = () => {
  useEffect(() => {
    document.title = "نسيت كلمة المرور";
  }, []);
  const navigate = useNavigate();

  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));

  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;
  const fieldH = isSmDown ? 46 : 52;

  const filledInputSx = {
    "& .MuiFilledInput-root": {
      bgcolor: "#ECF1F6",
      borderRadius: "15px",
      height: fieldH,
      p: 0,
    },
    "& .MuiFilledInput-input": {
      textAlign: "right",
      padding: "0 16px",
      lineHeight: `${fieldH}px`,
      fontFamily: "Cairo",
      fontSize: isSmDown ? "15px" : "16px",
      fontWeight: 500,
    },
    "& .MuiFilledInput-input::placeholder": { textAlign: "right" },
    "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
      borderBottom: "none",
    },
  };

  const [serverError, setServerError] = React.useState("");
  const [emailError, setEmailError] = React.useState(""); // أضف هذا
  const [email, setEmail] = React.useState(""); // أضف هذا

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    setEmailError("");
    // تحقق محلي
    if (!email.trim()) {
      setEmailError("يرجى إدخال البريد الإلكتروني");
      return;
    }

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const responseText = await res.clone().text();
      let isJson = false;
      let data = null;
      try {
        data = JSON.parse(responseText);
        isJson = true;
      } catch {
        isJson = false;
      }

      if (res.ok && isJson) {
        navigate("/verify-code?email=" + encodeURIComponent(email));
      } else {
        if (isJson) {
          if (data && data.errors && data.errors.email && data.errors.email.length > 0) {
            let msg = data.errors.email[0];
            if (msg === "The selected email is invalid.") {
              msg = "البريد الإلكتروني غير صحيح";
            } else if (msg === "The email field must be a valid email address.") {
              msg = "يرجى إدخال بريد إلكتروني صحيح";
            } else if (msg === "The email field is required.") {
              msg = "يرجى إدخال البريد الإلكتروني";
            }
            setEmailError(msg);
          } else if (data.message) {
            setServerError(data.message);
          } else {
            setServerError("فشل إرسال الكود. تأكد من صحة البريد الإلكتروني وحاول مرة أخرى.");
          }
        } else {
          setServerError("فشل إرسال الكود. هناك مشكلة في الاتصال بالسيرفر أو إعدادات الشبكة.");
        }
      }
    } catch (err) {
      setServerError("تعذر الاتصال بالسيرفر. حاول لاحقًا.");
    }
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        flexDirection: isMdDown ? "column" : "row-reverse",
        fontFamily: "Cairo, sans-serif",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: isSmDown ? "flex-start" : "center",
        backgroundColor: "#f5f5f5",
        boxSizing: "border-box",
        px: { xs: 2, md: 0 },
      }}
    >
      {isMdDown && (
        <Box sx={{ width: "100%", display: "flex", justifyContent: "center", mt: 0 }}>
          <Box
            component="img"
            src="/images/logo.png"
            alt="Tadrab Logo"
            sx={{ width: logoPx, height: logoPx, objectFit: "contain" }}
          />
        </Box>
      )}

      {!isMdDown && <LeftPromoPanel />}

      <Box
        dir="rtl"
        sx={{
          width: isSmDown ? "100%" : isMdDown ? "90vw" : "536px",
          backgroundColor: "transparent",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          ml: isMdDown ? 0 : "32px",
          mt: { xs: 3, sm: 4, md: 0 },
          mb: isMdDown ? 3 : 0,
        }}
      >
        <Stack alignItems="center" spacing={1.5} mb={2} mt={0}>
          {!isMdDown && (
            <img
              src="/images/logo.png"
              alt="Tadrab Logo"
              style={{ width: `${logoPx}px`, height: `${logoPx}px`, objectFit: "contain" }}
            />
          )}
          <Typography
            fontSize={isSmDown ? "28px" : isMdDown ? "34px" : "42px"}
            fontWeight={800}
            color="#0C1629"
            textAlign="center"
            sx={{ fontFamily: "Cairo" }}
          >
            هل نسيت كلمة المرور؟
          </Typography>
          <Typography
            fontSize={{ xs: 12, md: 13 }}
            color="#888"
            fontWeight={400}
            sx={{ textAlign: "center" }}
          >
            لا تقلق، سنرسل لك تعليمات إعادة التعيين
          </Typography>
        </Stack>

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }}>
          {serverError && (
            <Box sx={{ mb: 2 }}>
              <Typography
                color="error"
                fontWeight={600}
                fontSize={15}
                sx={{ textAlign: "right", direction: "rtl" }}
              >
                {serverError}
              </Typography>
            </Box>
          )}
          <Stack spacing={{ xs: XS_FIELD_TO_BUTTON, md: MD_FIELD_TO_BUTTON }} width="100%">
            <Stack spacing={{ xs: XS_LABEL_TO_FIELD, md: MD_LABEL_TO_FIELD }}>
              <Typography
                color="#000000cc"
                sx={{
                  fontFamily: "Cairo",
                  fontSize: isSmDown ? "16px" : "18px",
                  textAlign: "right",
                  width: "100%",
                }}
              >
                البريد الإلكتروني:
              </Typography>
              <TextField
                name="email"
                type="email"
                variant="filled"
                error={!!emailError}
                helperText={emailError}
                placeholder="أدخل بريدك الإلكتروني هنا"
                autoComplete="email"
                required
                fullWidth
                InputProps={{ disableUnderline: true, dir: "rtl" }}
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  setEmailError("");
                  setServerError("");
                }}
                sx={{
                  "& .MuiFilledInput-root": {
                    bgcolor: "#ECF1F6",
                    borderRadius: "15px",
                    height: 48,
                    p: 0,
                    boxShadow: "none",
                    border: !!emailError ? "1.5px solid #d32f2f" : "none", // الإطار الأحمر عند الخطأ فقط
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

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "#317B74",
                borderRadius: "18px",
                height: isSmDown ? "48px" : "56px",
                fontSize: isSmDown ? "16px" : "18px",
                fontWeight: 700,
                textAlign: "center",
                fontFamily: "Cairo",
                letterSpacing: "0.3px",
                "&:hover": { backgroundColor: "#2d6e69" },
              }}
            >
              إرسال
            </Button>

            <Typography
              variant="body2"
              align="center"
              fontSize={isSmDown ? "15px" : "16px"}
              fontWeight={500}
              sx={{
                color: "#0C1629",
                mt: { xs: XS_BUTTON_TO_FOOTER, md: MD_BUTTON_TO_FOOTER },
                fontFamily: "Cairo",
              }}
            >
              هل تذكرت كلمة المرور؟{" "}
              <Link
                component={RouterLink}
                to="/login"
                fontWeight={700}
                sx={{ fontFamily: "Cairo", color: "#0C6C6C", textDecoration: "none" }}
              >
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
