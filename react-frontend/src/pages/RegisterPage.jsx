// RegisterForm.jsx
import React, { useState, useEffect } from "react";
import {
  Box,

//  Button,

  Typography,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import StudentForm from "./StudentForm";
import CompanyForm from "./CompanyForm";

// تعديل تجريبي

const RegisterForm = () => {
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));

  const [role, setRole] = useState("student");

  const handleRoleChange = (event, newRole) => {
    if (newRole !== null) setRole(newRole);
       /* هذا تعليق تجريبي */
    console.log("Student page loaded");
  };

  useEffect(() => {
    document.title = "إنشاء حساب جديد";
  }, []);

  return (
 

    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        bgcolor: "#fff",
        fontFamily: "Cairo, sans-serif",
        overflow: "hidden",
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "center",
        px: { xs: 0, sm: 1, md: 1 },
      
      }}
    >

         <Box
  sx={{
    width: { xs: "100%", sm: "90%", md: "70%", lg: "50%" },
    maxWidth: 480,
    mx: "auto",                 
    minHeight:{sm: "100vh"},         
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",    
    alignItems: "center",      
    textAlign: "center",
    fontFamily: "Cairo, sans-serif",
  }}
>
 {/* العنوان + اللوجو */}
<Box
  sx={{
     display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    mb: 0,
    mr:{ xs: 0, sm: -10, md: -18, lg:-15 },
        flexDirection: "row-reverse", 

  }}
>
   <Box  sx={{
      textAlign: "left",    
    }}>
    <Typography
      sx={{
        fontWeight: 800,
        fontSize: { xs: "25px", sm: "30px", md: "30px" },   
        color: "#000",
        mb: 0.5,
        pl:15
      }}
    >
      حساب جديد
    </Typography>
    <Typography
      sx={{
        fontSize: { xs: "16px", sm: "20px" , lg:"20px" },
        color: "#434E58",
        ml:10
      }}
    >
      يرجى تعبئة البيانات التالية
    </Typography>
  </Box>
  <img
    src="/images/logo.png"
    alt="Logo"
    style={{
      width: "120px",       
      height: "120px",
      objectFit: "contain",
    }}
  />
 
</Box>


 {/* التبديل طالب/شركة */}
<ToggleButtonGroup
  value={role}
  exclusive
  onChange={handleRoleChange}
  fullWidth
  sx={{
    mt: 0,
    mb: 2,
    display: "flex",
    flexDirection: { xs: "row", sm: "row" }, 
    gap: { xs: 1, sm: 0 }, 
    "& .MuiToggleButton-root": {
      flex: 1,
      border: "none",
      borderBottom: { xs: "none", sm: "2px solid transparent" }, 
      borderRight: { xs: "none", sm: "none" },
      borderRadius: 0,
      fontSize: { xs: "16px", sm: "20px" }, 
      color: "#000",
      fontFamily: "Cairo, sans-serif",
      py: { xs: 1, sm: 1.5 }, 
    },
    "& .Mui-selected": {
      borderBottom: { xs: "2px solid #FFB400", sm: "2px solid #FFB400" },
      bgcolor: "transparent !important",
      color: "#000",
      fontWeight: "bold",
    },
  }}
>
    <ToggleButton value="student">طالب</ToggleButton>
  <ToggleButton value="company">شركة</ToggleButton>
</ToggleButtonGroup>


 {/* نموذج الشركة أو الطالب حسب الاختيار */}
 {role === "company" ? (
   <CompanyForm role={role} isSmDown={isSmDown} isMdDown={isMdDown} />
 ) : (
   <StudentForm role={role} isSmDown={isSmDown} isMdDown={isMdDown} />
 )}

 

</Box>


      {/* الجزء اليسار */}
      <Box
        sx={{
          width: { xs: "100%", sm: "100%", md: "61%", lg: "704px", xl: "45%" },
          height: { xs: "auto", sm: 500, md: 690, lg: 715, xl: 700 },
          position: "relative",
          top: { xs: 0, md: 6},
          left: { xs: 0, md: 10, lg: 130 },
          bgcolor: "#317B74",
          p: 2,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          borderRadius: { xs: 0, md: "20px" },
          opacity: 1,
          boxSizing: "border-box",
          overflow: "hidden",
          minWidth: 0,
          zIndex: 1,
          display: { xs: "none", sm: "none", md: "flex" }, // يخفيه في الموبايل
        }}
      >
        {/* النصوص */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            pt: { xs: 4, md: 7 },
            zIndex: 2,
          }}
        >
          <Typography
            sx={{
              color: "white",
              fontSize: { xs: "18px", sm: "22px", md: "28px" },
              fontWeight: "bold",
              textAlign: "center",
              fontFamily: "Cairo, sans-serif",
            }}
          >
            <span
              style={{
                fontWeight: 900,
                fontSize: "clamp(20px, 3vw, 28px)",
                lineHeight: "120%",
                color: "#fff",
                display: "block",
                width: "100%",
              }}
            >
              انطلق نحو النمو مستقبلك يبدأ هنا
            </span>
            <span
              style={{
                fontWeight: 900,
                fontSize: "clamp(28px, 5vw, 38px)",
                lineHeight: "120%",
                display: "block",
                width: "100%",
                marginTop: 20,
              }}
            >
              <span style={{ color: "#fff" }}>مع </span>
              <span
                style={{
                  color: "#f6a623",
                  fontSize: "clamp(32px, 6vw, 48px)",
                }}
              >
                تدّرب
              </span>
            </span>
          </Typography>
        </Box>

        {/* صور الخلفية */}
        <Box
          sx={{
            width: "90%",
            height: "80%",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "flex-start",
            position: "relative",
            zIndex: 1,
            p: 0,
            left:-50
          }}
        >
          <img
            src="/images/Intersect.png"
            alt=""
            style={{
              position: "absolute",
              width: "40%",
              top: "-10%",
              right: "0%",
              zIndex: 1,
              pointerEvents: "none",
              opacity: 0.1,
            }}
          />
          <img
            src="/images/Union.png"
            alt=""
            style={{
              position: "absolute",
              width: "45%",
              bottom: "-5%",
              left: "10%",
              zIndex: 1,
              pointerEvents: "none",
              opacity: 0.1,
            }}
          />
          <Box
            component="img"
            src="/images/labtob.png"
            alt="Student"
            sx={{
              width: { xs: "90%", sm: "80%", md: "100%" },
              height: "auto",
              objectFit: "contain",
              pointerEvents: "none",
              position: "relative",
              zIndex: 2,
              mx: "auto",
            }}
          />
        </Box>
      </Box>




    </Box>
  );
};

export default RegisterForm;
