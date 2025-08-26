import React from "react";
import {npm start

  Box,
  Stack,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  Button,
  Link,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const SignInPage = () => {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down("md")); // tablet & down
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm")); // phone
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));  // laptop/desktop

  // أحجام اللوجو القياسية
  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;

  // ارتفاع الحقل لتوسيط النص رأسيًا
  const fieldH = isSmDown ? 46 : 52;

  // ستايل موحد لحقل variant="filled" (البريد)
  const filledInputSx = {
    "& .MuiFilledInput-root": {
      bgcolor: "#ECF1F6",
      borderRadius: "15px",
      height: fieldH,
      p: 0,
    },
    "& .MuiFilledInput-input": {
      textAlign: "center",
      padding: "0 16px",
      lineHeight: `${fieldH}px`,
      fontFamily: "Cairo",
      fontSize: isSmDown ? "15px" : "16px",
      fontWeight: 500,
    },
    "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
      borderBottom: "none",
    },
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
      {/* لوجو أعلى الصفحة على الجوال/تابلت (ثابت) */}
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

      {/* الصورة الجانبية: تختفي على الجوال والتابلت */}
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

      {/* فورم */}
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
          mt: { xs: 3, sm: 4, md: 0 }, // ينزل المحتوى تحت اللوجو في الجوال/تابلت
          mb: isMdDown ? 3 : 0,
        }}
      >
        {/* العنوان فقط على الجوال/تابلت (اللوجو فوق) وعلى الدِسكتوب نظهر اللوجو + العنوان */}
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

        {/* الحقول */}
        <Stack spacing={isSmDown ? 2 : 4} width="100%">
          {/* البريد */}
          <Stack spacing={1.5}>
            <Typography color="#000000cc" sx={{ fontFamily: "Cairo", fontSize: isSmDown ? "16px" : "18px" }}>
              البريد الإلكتروني:
            </Typography>
            <TextField
              variant="filled"
              placeholder="أدخل البريد الإلكتروني"
              fullWidth
              InputProps={{ disableUnderline: true }}
              sx={filledInputSx}
            />
          </Stack>

          {/* كلمة المرور */}
          <Stack spacing={1.5}>
            <Typography color="#000000cc" sx={{ fontFamily: "Cairo", fontSize: isSmDown ? "16px" : "18px" }}>
              كلمة المرور:
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "#ECF1F6",
                borderRadius: "15px",
                justifyContent: "space-between",
                height: fieldH,
                px: 1,
                fontFamily: "Cairo",
              }}
            >
              <TextField
                type="password"
                variant="filled"
                placeholder="أدخل كلمة المرور"
                fullWidth
                InputProps={{ disableUnderline: true }}
                sx={{
                  "& .MuiFilledInput-root": {
                    bgcolor: "transparent",
                    height: "100%",
                    p: 0,
                  },
                  "& .MuiFilledInput-input": {
                    textAlign: "center",
                    padding: "0 16px",
                    lineHeight: `${fieldH}px`,
                    fontFamily: "Cairo",
                    fontSize: isSmDown ? "15px" : "16px",
                    fontWeight: 500,
                  },
                  "& .MuiFilledInput-underline:before, & .MuiFilledInput-underline:after": {
                    borderBottom: "none",
                  },
                }}
              />
              <IconButton>
                <img
                  src="/images/eye-icon.png"
                  alt="Toggle Password"
                  style={{ width: isSmDown ? "20px" : "22px", height: isSmDown ? "18px" : "20px" }}
                />
              </IconButton>
            </Box>
          </Stack>

          {/* نفس السطر: تذكرني لاحقًا (يمين) + هل نسيت كلمة المرور؟ (يسار) */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              mt: 1,
            }}
          >
            <FormControlLabel
              control={<Checkbox size="small" />}
              label={<Typography sx={{ fontFamily: "Cairo", fontSize: "12px" }}>تذكرني لاحقًا</Typography>}
              sx={{ m: 0 }}
            />
            <Link
              href="#"
              sx={{
                fontFamily: "Cairo",
                fontWeight: 600,
                fontSize: "12px",
                color: "#D32F2F",
                textDecoration: "none",
              }}
            >
              هل نسيت كلمة المرور؟
            </Link>
          </Box>

          {/* زر الدخول */}
          <Button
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
              href="#"
              fontWeight={700}
              sx={{ fontFamily: "Cairo", color: "#0C6C6C", textDecoration: "none" }}
            >
              إنشاء حساب جديد
            </Link>
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
};

export default SignInPage;
