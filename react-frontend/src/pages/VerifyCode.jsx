// frontend/src/pages/VerifyCodePage.jsx
import React, { useRef } from "react";
import {
  Box,
  Stack,
  Typography,
  Button,
  TextField,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const VerifyCodePage = () => {
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));

  // refs للانتقال بين خانات الكود
  const inputsRef = useRef(Array.from({ length: 6 }, () => React.createRef()));

  const handleChange = (e, idx) => {
    const val = e.target.value.replace(/\D/g, "");
    e.target.value = val.slice(0, 1);
    if (val && idx < 5) inputsRef.current[idx + 1].current?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !e.currentTarget.value && idx > 0) {
      inputsRef.current[idx - 1].current?.focus();
    }
    if (e.key === "ArrowLeft" && idx > 0) inputsRef.current[idx - 1].current?.focus();
    if (e.key === "ArrowRight" && idx < 5) inputsRef.current[idx + 1].current?.focus();
  };

  const handlePaste = (e) => {
    const data = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
    if (!data) return;
    data.split("").forEach((d, i) => {
      if (inputsRef.current[i]?.current) inputsRef.current[i].current.value = d;
    });
    const last = Math.min(data.length - 1, 5);
    inputsRef.current[last].current?.focus();
    e.preventDefault();
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Cairo, sans-serif",
        backgroundColor: "#f5f5f5",
        overflow: "hidden",
        flexDirection: isMdDown ? "column" : "row-reverse",
      }}
    >
      {/* الشق الأيسر (نفس ResetPassword) */}
      {!isSmDown && (
        <Box
          sx={{
            width: isMdDown ? "90vw" : "704px",
            height: isMdDown ? "400px" : "880px",
            backgroundColor: "#317B74",
            borderRadius: "25px",
            position: "relative",
            overflow: "hidden",
            margin: isMdDown ? "0 auto 0" : "0 32px 0 0",
            marginTop: isMdDown ? "-20px" : "-40px",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              backgroundImage: "url('/images/labtob.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              zIndex: 1,
            }}
          />
          <img
            src="/images/Intersect.png"
            alt=""
            style={{
              position: "absolute",
              width: "426.62px",
              height: "426.93px",
              top: "-107px",
              left: "325px",
              opacity: 0.1,
              zIndex: 2,
            }}
          />
          <img
            src="/images/Union.png"
            alt=""
            style={{
              position: "absolute",
              width: "414.21px",
              height: "498.15px",
              bottom: 0,
              left: "217px",
              opacity: 0.1,
              zIndex: 2,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: "64px",
              left: "180px",
              width: "420px",
              height: "120px",
              textAlign: "center",
              color: "#fff",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              opacity: 1,
            }}
          >
            <Typography fontSize="24px" fontWeight={900} sx={{ lineHeight: 1 }}>
              انطلق نحو النمو، مستقبلك يبدأ هنا
            </Typography>
            <Typography fontSize="24px" fontWeight={900} mt={5} sx={{ lineHeight: 1 }}>
              مع{" "}
              <Box
                component="span"
                sx={{ color: "#F9A825", fontSize: "48px", fontWeight: 900, lineHeight: "100%" }}
              >
                تدرّب
              </Box>
            </Typography>
          </Box>
        </Box>
      )}

      {/* الشق الأيمن (رمز التحقق) */}
      <Box
        dir="rtl"
        sx={{
          width: isSmDown ? "100vw" : "536px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          px: isSmDown ? 2 : 0,
          pt: isSmDown ? 4 : 6,
        }}
      >
        {/* Logo + عناوين */}
        <Stack width={isSmDown ? "160px" : "250px"} alignItems="center" spacing={1.5} mb={2}>
          <img
            src="/images/logo.png" // logo.png
            alt="Tadrab Logo"
            style={{ width: isSmDown ? "120px" : "200px", height: "auto" }}
          />
          <Typography fontSize={isSmDown ? "22px" : "23px"} fontWeight={800} color="#000">
            رمز التحقق
          </Typography>
          <Typography fontSize="13px" color="#7b7b7b">
            يرجى إدخال الرمز الذي أرسلناه إلى البريد
          </Typography>
          <Typography fontSize="13px" sx={{ color: "#317B74" }}>
            example@gmail.com
          </Typography>
        </Stack>

        {/* حقول الرمز */}
        <Stack
          direction="row"
          spacing={2.5}
          justifyContent="center"
          alignItems="center"
          sx={{ width: "100%", mt: isSmDown ? 1 : 2 }}
          onPaste={handlePaste}
        >
          {[...Array(6)].map((_, i) => (
            <TextField
              key={i}
              inputRef={inputsRef.current[i]}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              inputProps={{
                maxLength: 1,
                inputMode: "numeric",
                pattern: "[0-9]*",
                style: {
                  textAlign: "center",
                  fontSize: "18px",
                  fontWeight: 700,
                  width: "52px",
                  height: "52px",
                  padding: 0,
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "50%",
                  width: "52px",
                  height: "52px",
                },
              }}
            />
          ))}
        </Stack>

        {/* زر الإرسال (منزّل لتحت) */}
        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: "#317B74",
            borderRadius: "15px",
            height: isSmDown ? "40px" : "48px",
            fontWeight: 600,
            "&:hover": { backgroundColor: "#2d6e69" },
            mt: isSmDown ? 7 : 10, // نزّل الزر
            mb: 2,
          }}
        >
          إرسال
        </Button>

        {/* إعادة الإرسال */}
        <Typography fontSize="13px" color="#888">
          ألم تستلم الرمز؟{" "}
          <Box component="span" sx={{ color: "#317B74", cursor: "pointer" }}>
            أعد إرسال الرمز
          </Box>
        </Typography>
      </Box>
    </Box>
  );
};

export default VerifyCodePage;
