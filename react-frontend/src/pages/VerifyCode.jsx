// frontend/src/pages/VerifyCodePage.jsx
import React, { useMemo } from "react";
import { Box, Stack, Typography, Button, TextField } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const VerifyCodePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); 
  const CODE_LENGTH = isMobile ? 4 : 6;

 
  const inputsRef = useMemo(
    () => Array.from({ length: CODE_LENGTH }, () => React.createRef()),
    [CODE_LENGTH]
  );

  const handleChange = (e, idx) => {
    const val = e.target.value.replace(/\D/g, "");
    e.target.value = val.slice(0, 1);
    if (val && idx < CODE_LENGTH - 1) inputsRef[idx + 1].current?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !e.currentTarget.value && idx > 0)
      inputsRef[idx - 1].current?.focus();
    if (e.key === "ArrowLeft" && idx > 0) inputsRef[idx - 1].current?.focus();
    if (e.key === "ArrowRight" && idx < CODE_LENGTH - 1)
      inputsRef[idx + 1].current?.focus();
  };

  const handlePaste = (e) => {
    const data = (e.clipboardData.getData("text") || "")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);
    if (!data) return;
    data.split("").forEach((d, i) => {
      if (inputsRef[i]?.current) inputsRef[i].current.value = d;
    });
    inputsRef[Math.min(data.length - 1, CODE_LENGTH - 1)].current?.focus();
    e.preventDefault();
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
        fontFamily: "Cairo, sans-serif",
        bgcolor: "#f5f5f5",
        flexDirection: { xs: "column", md: "row-reverse" },

       
        alignItems: { xs: "stretch", md: "center" },
        justifyContent: { xs: "flex-start", md: "center" },
        pt: { xs: 2, sm: 3, md: 0 },

        overflow: "hidden",
        px: { xs: 2, sm: 3, md: 0 },
        gap: { xs: 3, md: 4 },
      }}
    >
      {/* العمود الأيسر (خلفية + صورة) — مخفي على الجوال */}
      <Box
        sx={{
          display: { xs: "none", sm: "none", md: "block" },
          width: { md: 680, lg: 704 },
          height: { md: 560, lg: 880 },
          bgcolor: "#317B74",
          borderRadius: "25px",
          position: "relative",
          overflow: "hidden",
          mr: { md: 0, lg: 2 },
          mt: { md: -2, lg: -4 },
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
        <Box
          component="img"
          src="/images/Intersect.png"
          alt=""
          sx={{ position: "absolute", width: 426, height: 427, top: -107, left: 325, opacity: 0.1, zIndex: 2 }}
        />
        <Box
          component="img"
          src="/images/Union.png"
          alt=""
          sx={{ position: "absolute", width: 414, height: 498, bottom: 0, left: 217, opacity: 0.1, zIndex: 2 }}
        />

        <Stack
          sx={{
            position: "absolute",
            top: { md: 40, lg: 64 },
            left: { md: 120, lg: 180 },
            width: { md: 380, lg: 420 },
            height: 120,
            zIndex: 3,
            color: "#fff",
            textAlign: "center",
            alignItems: "center",
            justifyContent: "center",
          }}
          spacing={3}
        >
          <Typography sx={{ fontWeight: 900, fontSize: { md: 20, lg: 24 }, lineHeight: 1 }}>
            انطلق نحو النمو، مستقبلك يبدأ هنا
          </Typography>
          <Typography sx={{ fontWeight: 900, fontSize: { md: 20, lg: 24 }, lineHeight: 1 }}>
            مع{" "}
            <Box component="span" sx={{ color: "#F9A825", fontSize: { md: 40, lg: 48 }, fontWeight: 900 }}>
              تدرّب
            </Box>
          </Typography>
        </Stack>
      </Box>

      {/* العمود الأيمن (الفورم) */}
      <Box
        dir="rtl"
        sx={{
          width: { xs: "100%", sm: "100%", md: 536 },
          minHeight: { xs: "auto", md: "100%" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          px: { xs: 0.5, sm: 2, md: 0 },
          pt: { xs: 1, sm: 2, md: 0 },
          mt: { md: -6, lg: -8 }, 
          pb: { xs: 4, sm: 5, md: 0 },
        }}
      >
        {/* الشعار  */}
        <Box
          component="img"
          src="/images/logo.png"
          alt="Tadrab Logo"
          sx={{
            width: { xs: 280, sm: 300, md: 250 },   
            height: { xs: 280, sm: 300, md: 250 },
            objectFit: "contain",
            mt: { xs: -1, sm: -1, md: 0 },          
            mb: { xs: 1, sm: 1.5, md: 1.5 },
            alignSelf: "center",
          }}
        />

        <Typography
          sx={{
            fontWeight: 800,
            color: "#000",
            fontSize: { xs: 26, sm: 26, md: 26 },
            mb: { xs: 0.5, md: 1 },
            textAlign: "center",
          }}
        >
          رمز التحقق
        </Typography>
        <Typography sx={{ color: "#7b7b7b", fontSize: { xs: 14, sm: 15, md: 16 }, textAlign: "center" }}>
          يرجى إدخال الرمز الذي أرسلناه إلى البريد
        </Typography>
        <Typography sx={{ color: "#317B74", fontSize: 13, mt: 1, mb: { xs: 1.5, md: 2 }, textAlign: "center" }}>
          example@gmail.com
        </Typography>

        {/* خانات الرمزه */}
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          gap={{ xs: 2.2, sm: 2.25, md: 2.5 }}
          sx={{ width: "100%", mt: { xs: 0.5, md: 1 } }}
          onPaste={handlePaste}
        >
          {Array.from({ length: CODE_LENGTH }).map((_, i) => (
            <TextField
              key={i}
              inputRef={inputsRef[i]}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              inputProps={{ maxLength: 1, inputMode: "numeric", pattern: "[0-9]*" }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  width: { xs: 48, sm: 50, md: 52 },
                  height: { xs: 48, sm: 50, md: 52 },
                  borderRadius: "50%",
                  border: "2px solid #9AA4AC",
                  bgcolor: "#fff",
                  "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(154,164,172,0.18)" },
                  "& input": {
                    textAlign: "center",
                    fontWeight: 700,
                    padding: 0,
                    fontSize: { xs: 20, sm: 20, md: 22 },
                  },
                },
              }}
            />
          ))}
        </Stack>

        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: { xs: 3.5, sm: 4.5, md: 6 },
            mb: 2,
            height: { xs: 46, sm: 48, md: 50 },
            borderRadius: "15px",
            bgcolor: "#317B74",
            fontWeight: 600,
            "&:hover": { bgcolor: "#2d6e69" },
          }}
        >
          إرسال
        </Button>

        <Typography sx={{ fontSize: 13, color: "#888", textAlign: "center" }}>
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
