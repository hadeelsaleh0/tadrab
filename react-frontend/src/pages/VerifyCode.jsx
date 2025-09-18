// frontend/src/pages/VerifyCodePage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Box, Stack, Typography, Button, TextField, Link, Alert } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useLocation, useNavigate } from "react-router-dom";

const VerifyCodePage = () => {
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isLgUp   = useMediaQuery(theme.breakpoints.up("lg"));

  // ثبّت الطول على 6 (عدّل عند الحاجة)
  const CODE_LENGTH = 6;
  const navigate = useNavigate();
  const logoPx = isSmDown ? 250 : isMdDown ? 260 : isLgUp ? 340 : 300;

  // ريفرنِسات الخانات
  const inputsRef = useMemo(
    () => Array.from({ length: CODE_LENGTH }, () => React.createRef()),
    [CODE_LENGTH]
  );

  // الحالة
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(""));
  const code = useMemo(() => digits.join(""), [digits]);

  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const emailFromLink = params.get("email") || "";
  const emailFromStorage = typeof window !== "undefined" ? sessionStorage.getItem("tadrab_email") || "" : "";
  const email = emailFromLink || emailFromStorage;

  const [resendCd, setResendCd] = useState(0);
  const [successMsg, setSuccessMsg] = useState("");
  const [serverError, setServerError] = useState("");
  const [fieldError, setFieldError] = useState("");

  
  useEffect(() => {
    setDigits(Array(CODE_LENGTH).fill(""));
  }, [CODE_LENGTH]);

  // عدّاد إعادة الإرسال (UI فقط)
  useEffect(() => {
    if (resendCd <= 0) return;
    const t = setInterval(() => setResendCd(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendCd]);

  useEffect(() => {
    document.title = "رمز التحقق";
  }, []);

  const setDigit = (idx, val) => {
    setDigits(prev => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  };

  const handleChange = (e, idx) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 1);
    setDigit(idx, val);
    e.target.value = val;
    if (val && idx < CODE_LENGTH - 1) inputsRef[idx + 1].current?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !e.currentTarget.value && idx > 0) {
      inputsRef[idx - 1].current?.focus();
      setDigit(idx - 1, "");
    }
    if (e.key === "ArrowLeft" && idx > 0) inputsRef[idx - 1].current?.focus();
    if (e.key === "ArrowRight" && idx < CODE_LENGTH - 1) inputsRef[idx + 1].current?.focus();
  };

  const handlePaste = (e) => {
    const data = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, CODE_LENGTH);
    if (!data) return;
    const arr = Array(CODE_LENGTH).fill("");
    data.split("").forEach((d, i) => {
      arr[i] = d;
      if (inputsRef[i]?.current) inputsRef[i].current.value = d;
    });
    setDigits(arr);
    inputsRef[Math.min(data.length - 1, CODE_LENGTH - 1)].current?.focus();
    e.preventDefault();
  };

  //  بدون fetch: تجهيز payload + إطلاق Events للاستماع لاحقًا من الباك/التكامل
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setServerError("");
    setFieldError("");

    if (code.length !== CODE_LENGTH) {
      setFieldError(`أدخل ${CODE_LENGTH} أرقام كاملة`);
      return;
    }

    // عكس الكود قبل الإرسال ليطابق ترتيب الكود في الإيميل
    const reversedCode = code.split("").reverse().join("");
    const payload = { code: reversedCode, email };
    try {
      const res = await fetch("http://localhost:8000/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessMsg("تم التحقق بنجاح، سيتم تحويلك...");
        setTimeout(() => {
          navigate(`/reset-password?email=${encodeURIComponent(email)}&code=${encodeURIComponent(reversedCode)}`);
        }, 1200);
      } else {
        setServerError(data.message || "الكود غير صحيح. حاول مرة أخرى.");
      }
    } catch (err) {
      setServerError("حدث خطأ أثناء التحقق. حاول لاحقًا.");
    }
  };

  const handleResend = () => {
    if (resendCd > 0) return;

    const payload = { email };
    window.dispatchEvent(new CustomEvent("tadrab:resend-code", { detail: payload }));
    console.log("tadrab:resend-code", payload);

    setSuccessMsg("تم تجهيز طلب إعادة الإرسال (UI).");
    setResendCd(60); // عدّاد واجهة فقط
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
      {/* بانل يسار */}
      <Box
        sx={{
          display: { xs: "none", md: "none", lg: "block" },
          width: 704,
          height: 880,
          bgcolor: "#317B74",
          borderRadius: "25px",
          position: "relative",
          overflow: "hidden",
          mr: { lg: 2 },
          mt: { lg: -4 },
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
          sx={{ position: "absolute", width: 426, height: 427, top: -107, left: 325, opacity: 0.1, zIndex: 2 }} />
        <Box component="img" src="/images/Union.png" alt=""
          sx={{ position: "absolute", width: 414, height: 498, bottom: 0, left: 217, opacity: 0.1, zIndex: 2 }} />

        <Stack
          sx={{
            position: "absolute",
            top: 64,
            left: 180,
            width: 420,
            height: 120,
            zIndex: 3,
            color: "#fff",
            textAlign: "center",
            alignItems: "center",
            justifyContent: "center",
          }}
          spacing={3}
        >
          <Typography sx={{ fontWeight: 900, fontSize: 24, lineHeight: 1 }}>
            انطلق نحو النمو، مستقبلك يبدأ هنا
          </Typography>
          <Typography sx={{ fontWeight: 900, fontSize: 24, lineHeight: 1 }}>
            مع{" "}
            <Box component="span" sx={{ color: "#F9A825", fontSize: 48, fontWeight: 900 }}>
              تدرّب
            </Box>
          </Typography>
        </Stack>
      </Box>

      {/* العمود الأيمن (الفورم) */}
      <Box
        dir="rtl"
        sx={{
          width: { xs: "100%", md: 536 },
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
        {/* الشعار */}
        <Box
          component="img"
          src="/images/logo.png"
          alt="Tadrab Logo"
          sx={{
            width: logoPx,
            height: logoPx,
            objectFit: "contain",
            mt: { xs: -1, sm: -1, md: 0 },
            mb: { xs: 1, sm: 1.5, md: 1.5 },
            alignSelf: "center",
          }}
        />

        <Typography sx={{ fontWeight: 800, color: "#0C1629", fontSize: { xs: 28, md: 28 }, mb: 0.5, textAlign: "center" }}>
          رمز التحقق
        </Typography>
        <Typography sx={{ color: "#7b7b7b", fontSize: { xs: 14, md: 16 }, textAlign: "center" }}>
          يرجى إدخال الرمز الذي أرسلناه إلى البريد
        </Typography>
        {email ? (
          <Typography sx={{ color: "#317B74", fontSize: 13, mt: 1, textAlign: "center", direction: "ltr" }}>
            {email}
          </Typography>
        ) : (
          <Typography sx={{ color: "#317B74", fontSize: 13, mt: 1, textAlign: "center" }}>
            example@gmail.com
          </Typography>
        )}

        {/* رسائل واجهة */}
        <Stack sx={{ width: "100%", mt: 2 }} spacing={1}>
          {successMsg && <Alert severity="success" sx={{ borderRadius: 2 }}>{successMsg}</Alert>}
          {serverError && <Alert severity="error" sx={{ borderRadius: 2 }}>{serverError}</Alert>}
          {fieldError && !serverError && <Alert severity="warning" sx={{ borderRadius: 2 }}>{fieldError}</Alert>}
        </Stack>

        {/* عنوان الحقل */}
        <Typography
          sx={{
            width: "100%",
            textAlign: "right",
            color: "#5B6B73",
            fontWeight: 600,
            fontSize: { xs: 16, md: 18 },
            mt: { xs: 4, sm: 5, md: 4 },
            mb: { xs: 1.25, md: 1.5 },
          }}
        >
          الرمز:
        </Typography>

        {/* الفورم */}
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ width: "100%" }} onPaste={handlePaste}>
          {/* hidden inputs للاتساق مع الباك لاحقًا */}
          <input type="hidden" name="code" value={code} />
          {email && <input type="hidden" name="email" value={email} />}

          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            gap={{ xs: 3.2, sm: 3.6, md: 2.6 }}
            sx={{ width: "100%" }}
          >
            {Array.from({ length: CODE_LENGTH }).map((_, i) => (
              <TextField
                key={i}
                inputRef={inputsRef[i]}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                inputProps={{ maxLength: 1, inputMode: "numeric", pattern: "[0-9]*", style: { textAlign: "center" }, dir: "ltr" }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    width: { xs: 50, sm: 54, md: 52 },
                    height: { xs: 50, sm: 54, md: 52 },
                    borderRadius: "50%",
                    border: "2px solid #9AA4AC",
                    bgcolor: "#fff",
                    "&.Mui-focused": { boxShadow: "0 0 0 3px rgba(154,164,172,0.18)" },
                    "& input": {
                      textAlign: "center",
                      fontWeight: 700,
                      padding: 0,
                      fontSize: { xs: 22, sm: 22, md: 22 },
                    },
                  },
                  "& fieldset": { border: "none" },
                }}
              />
            ))}
          </Stack>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: { xs: 3.5, sm: 4.5, md: 5 },
              mb: 2,
              height: { xs: 46, md: 50 },
              borderRadius: "15px",
              bgcolor: "#317B74",
              fontWeight: 600,
              "&:hover": { bgcolor: "#2d6e69" },
            }}
          >
            إرسال
          </Button>
        </Box>

        <Typography sx={{ fontSize: 13, color: "#888", textAlign: "center" }}>
          ألم تستلم الرمز؟{" "}
          <Link
            component="button"
            type="button"
            underline="none"
            onClick={handleResend}
            disabled={resendCd > 0}
            sx={{ color: resendCd > 0 ? "#9AA4AC" : "#317B74", cursor: "pointer", fontWeight: 600 }}
          >
            {resendCd > 0 ? `أعد الإرسال خلال ${resendCd}s` : "أعد إرسال الرمز"}
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default VerifyCodePage;
