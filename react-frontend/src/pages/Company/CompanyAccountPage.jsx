import React, { useState } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";


export default function CompanyAccountPage() {
  const [company, setCompany] = useState({
    img: "",
    name: "اسم الشركة",
    specialty: "تخصص الشركة",
    description: "وصف الشركة يظهر هنا ويمكن تعديله.",
    phone: "0599999999",
    address: "العنوان هنا",
    commercialNumber: "123456789",
  });

  const [edit, setEdit] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCompany({ ...company, img: URL.createObjectURL(file) });
    }
  };

  const handleSave = () => {
    setEdit(false);
    // هنا يمكنك إرسال البيانات للباك اند
  };


  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        py: 4,
        px: 1,
        fontFamily: "Cairo, system-ui, sans-serif",
        width: '100%'
      }}
    >
      {/* محتوى الصفحة الرئيسية */}
      <Box
        sx={{
          width: '100%',
          bgcolor: "#fff",
          borderRadius: 4,
          boxShadow: "0 4px 24px #1C837933",
          p: { xs: 2, md: 6 },
          fontFamily: "Cairo, sans-serif",
          mt: 2,
        }}
      >
        <Box
          sx={{
            bgcolor: "#fff",
            borderRadius: 4,
            boxShadow: "0 4px 24px #1C837933",
            p: { xs: 2, md: 6 }, 
            fontFamily: "Cairo, sans-serif",
            mt: 2,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
            <Avatar
              src={company.img}
              sx={{
                width: 140, 
                height: 140,
                bgcolor: "#E5E7EB",
                mb: 2,
                boxShadow: "0 2px 8px #317B7444",
                border: "2.5px solid #1C8379",
              }}
            />
            {edit && (
              <Button
                variant="outlined"
                component="label"
                sx={{ mb: 2, fontFamily: "Cairo", fontWeight: 700, color: "#1C8379", borderColor: "#1C8379" }}
              >
                تعديل الصورة
                <input type="file" hidden accept="image/*" onChange={handleImageChange} />
              </Button>
            )}
            <Typography variant="h5" fontWeight={900} color="#317B74" sx={{ mb: 1 }}>
              {company.name}
            </Typography>
            <Typography color="#245e5a" fontWeight={700} sx={{ mb: 1 }}>
              {company.specialty}
            </Typography>
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              الوصف:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                multiline
                minRows={2}
                value={company.description}
                onChange={e => setCompany({ ...company, description: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.description}</Typography>
            )}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              رقم الجوال:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                value={company.phone}
                onChange={e => setCompany({ ...company, phone: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.phone}</Typography>
            )}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              العنوان:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                value={company.address}
                onChange={e => setCompany({ ...company, address: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.address}</Typography>
            )}
          </Box>
          <Box sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#317B74" sx={{ mb: 0.5 }}>
              الرقم التجاري:
            </Typography>
            {edit ? (
              <TextField
                fullWidth
                value={company.commercialNumber}
                onChange={e => setCompany({ ...company, commercialNumber: e.target.value })}
                sx={{ mb: 1, fontFamily: "Cairo" }}
              />
            ) : (
              <Typography color="#434E58">{company.commercialNumber}</Typography>
            )}
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            {edit ? (
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#1C8379",
                  color: "#fff",
                  fontFamily: "Cairo",
                  fontWeight: 700,
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: "0 2px 8px #1C837933",
                  "&:hover": { bgcolor: "#317B74" },
                }}
                onClick={handleSave}
              >
                حفظ التعديلات
              </Button>
            ) : (
              <IconButton
                sx={{
                  bgcolor: "#E5F6F3",
                  color: "#1C8379",
                  fontFamily: "Cairo",
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  boxShadow: "0 2px 8px #1C837933",
                  "&:hover": { bgcolor: "#1C8379", color: "#fff" },
                }}
                onClick={() => setEdit(true)}
              >
                <EditIcon />
                <Typography sx={{ fontWeight: 700, ml: 1 }}>تعديل</Typography>
              </IconButton>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}