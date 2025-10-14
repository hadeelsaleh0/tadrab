import React, { useRef, useState } from "react";
import {
  Box,
  Stack,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  Button,
  Link,
  IconButton,
  InputAdornment,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";

const SignInPage = () => {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));

  const navigate = useNavigate();

  // NEW: refs + state لإدارة الأخطاء وعرض/إخفاء كلمة المرور
  const emailRef = useRef(null);
  const pwdRef   = useRef(null);
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });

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
    "& .MuiFilledInput-input::placeholder": {
      textAlign: "right",
    },
    "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
      borderBottom: "none",
    },
  };

  const validate = (payload) => {
    const e = { email: "", password: "" };
    if (!payload.email.trim()) e.email = "البريد الإلكتروني مطلوب";
    if (!payload.password.trim()) e.password = "كلمة المرور مطلوبة";
    setErrors(e);
    // رجّع true إذا ما فيه أخطاء
    return !e.email && !e.password;
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    const fd = new FormData(evt.currentTarget);
    const payload = {
      email: (fd.get("email") || "").toString(),
      password: (fd.get("password") || "").toString(),
      remember: fd.get("remember") != null,
    };

    const ok = validate(payload);
    if (!ok) {
      if (errors.email) emailRef.current?.focus();
      else if (errors.password) pwdRef.current?.focus();
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (res.status === 422) {
        const data = await res.json();
        const firstServerError =
          Object.values(data.errors || {}).flat()?.[0] || "تحقّق من المدخلات";
        alert(firstServerError);
        return;
      }
      if (res.status === 401) {
        alert("بيانات الدخول غير صحيحة");
        return;
      }
      if (!res.ok) {
        const msg = await res.text();
        alert(msg || `حدث خطأ غير متوقع (${res.status})`);
        return;
      }

      // التحديث: حفظ معلومات إضافية
      const data = await res.json();
      localStorage.setItem("token", data.token);
      
      // ← حفظ معلومات "تذكرني" و تاريخ انتهاء الصلاحية
      if (data.remember) {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 7);
        localStorage.setItem("rememberMe", "true");
        localStorage.setItem("tokenExpiry", expiryDate.toISOString());
      } else {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 1);
        localStorage.setItem("rememberMe", "false");
        localStorage.setItem("tokenExpiry", expiryDate.toISOString());
      }
      
      console.log("نوع المستخدم:", data.role);
      console.log("تذكرني:", data.remember ? "7 أيام" : "24 ساعة");
      
      // التوجيه حسب نوع المستخدم
      if (data.role === "company") {
        navigate("/opportunities", { replace: true });      
      } else if (data.role === "university") {
        navigate("/university/requests", { replace: true });
      } else if (data.role === "student") {
        navigate("/student/opportunities", { replace: true });
      } else {
        console.error("نوع مستخدم غير معروف:", data.role);
        alert(`نوع المستخدم غير معروف: ${data.role}`);
      }
    } catch (err) {
      console.error("خطأ في تسجيل الدخول:", err);
      alert("تعذّر الاتصال بالخادم");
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

      {!isMdDown && (
        <Box
          sx={{
            width: 704,
            height: 880,
            backgroundColor: "#317B74",
            borderRadius: "25px",
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box",
            mr: "32px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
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
          <>
            <img
              src="/images/Intersect.png"
              alt=""
              style={{
                position: "absolute",
                width: "426.62px",
                height: "426.93px",
                top: "-107px",
                left: "325px",
                zIndex: 2,
                pointerEvents: "none",
                opacity: 0.1,
              }}
            />
            <img
              src="/images/Union.png"
              alt=""
              style={{
                position: "absolute",
                width: "414.21px",
                height: "498.15px",
                top: "415px",
                left: "217px",
                zIndex: 2,
                pointerEvents: "none",
                opacity: 0.1,
              }}
            />
          </>
          <Box
            sx={{
              position: "absolute",
              top: "30px",
              left: "167px",
              width: "371px",
              height: "141px",
              textAlign: "right",
              zIndex: 3,
            }}
          >
            <Typography fontSize="38px" fontWeight={900} color="#fff" sx={{ fontFamily: "Cairo" }}>
              أهلا بك بمنصة{" "}
              <Box component="span" sx={{ color: "#F9A825", fontSize: "54px" }}>
                تدرّب
              </Box>
            </Typography>
            <Typography
              fontSize="22px"
              fontWeight={700}
              sx={{ fontFamily: "Cairo", color: "#fff", width: "100%", textAlign: "center", mt: "8px" }}
            >
              لطلاب الجامعة الاسلامية
            </Typography>
          </Box>
        </Box>
      )}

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
            تسجيل الدخول
          </Typography>
        </Stack>

        <Box component="form" onSubmit={handleSubmit} noValidate width="100%">
          <Stack spacing={isSmDown ? 2 : 4} width="100%">
            {/* البريد */}
            <Stack spacing={1.5}>
              <Typography
                color="#000000cc"
                sx={{ fontFamily: "Cairo", fontSize: isSmDown ? "16px" : "18px", textAlign: "right", width: "100%" }}
              >
                البريد الإلكتروني:
              </Typography>
              <TextField
                name="email"
                type="email"
                variant="filled"
                placeholder="أدخل البريد الإلكتروني"
                autoComplete="email"
                required
                fullWidth
                inputRef={emailRef}
                InputProps={{ disableUnderline: true }}
                inputProps={{ dir: "rtl" }}
                sx={filledInputSx}
                error={Boolean(errors.email)}
                helperText={errors.email}
                FormHelperTextProps={{ sx: { mx: 1 } }}
                onChange={() => setErrors((s) => ({ ...s, email: "" }))}
              />
            </Stack>

            {/* كلمة المرور */}
            <Stack spacing={1.5}>
              <Typography
                color="#000000cc"
                sx={{ fontFamily: "Cairo", fontSize: isSmDown ? "16px" : "18px", textAlign: "right", width: "100%" }}
              >
                كلمة المرور:
              </Typography>

              <TextField
                name="password"
                type={showPwd ? "text" : "password"}
                variant="filled"
                placeholder="أدخل كلمة المرور"
                autoComplete="current-password"
                required
                fullWidth
                inputRef={pwdRef}
                inputProps={{ dir: "rtl" }}
                sx={{
                  ...filledInputSx,
                  "& .MuiFilledInput-root": {
                    ...filledInputSx["& .MuiFilledInput-root"],
                    px: 1,
                  },
                }}
                InputProps={{
                  disableUnderline: true,
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={showPwd ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                        onClick={() => setShowPwd((v) => !v)}
                        edge="end"
                      >
                        <img
                          src="/images/eye-icon.png"
                          alt=""
                          style={{ width: isSmDown ? "20px" : "22px", height: isSmDown ? "18px" : "20px" }}
                        />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                error={Boolean(errors.password)}
                helperText={errors.password}
                FormHelperTextProps={{ sx: { mx: 1 } }}
                onChange={() => setErrors((s) => ({ ...s, password: "" }))}
              />
            </Stack>

            {/* تذكّرني / نسيت كلمة المرور */}
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                width: "100%",
                mt: 1,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <FormControlLabel
                  control={<Checkbox name="remember" size="small" sx={{ color: "#317B74" }} />}
                  label={
                    <Typography sx={{ fontFamily: "Cairo", fontSize: "14px", fontWeight: 500 }}>
                      تذكرني  
                    </Typography>
                  }
                  sx={{ m: 0, mb: 0.5 }}
                />
              </Box>

              <Link
                component={RouterLink}
                to="/forget-password"
                sx={{ 
                  fontFamily: "Cairo", 
                  fontWeight: 600, 
                  fontSize: "12px", 
                  color: "#D32F2F", 
                  textDecoration: "none",
                  mt: 0.5
                }}
              >
                هل نسيت كلمة المرور؟
              </Link>
            </Box>

            {/* زر الدخول */}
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
              تسجيل الدخول
            </Button>

            {/* إنشاء حساب */}
            <Typography
              variant="body2"
              align="center"
              fontSize={isSmDown ? "15px" : "16px"}
              fontWeight={500}
              sx={{ fontFamily: "Cairo" }}
            >
              ليس لديك حساب؟{" "}
              <Link
                component={RouterLink}
                to="/register"
                fontWeight={700}
                sx={{ fontFamily: "Cairo", color: "#0C6C6C", textDecoration: "none" }}
              >
                إنشاء حساب جديد
              </Link>
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default SignInPage;