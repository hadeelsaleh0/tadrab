import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import useMediaQuery from "@mui/material/useMediaQuery";
import Drawer from "@mui/material/Drawer";
import { Link } from "react-router-dom";

// Sidebar component
function Sidebar({ onClose }) {
  const isMobile = useMediaQuery("(max-width:900px)");
  return (
    <Card
      sx={{
        borderRadius: 4,
        position: isMobile ? "relative" : "fixed",
        top: isMobile ? undefined : 0,
        right: isMobile ? undefined : 0,
        height: isMobile ? "100%" : "100vh",
        width: isMobile ? "100%" : 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxSizing: "border-box",
        py: 4,
        px: 0,
        m: 0,
        zIndex: 1200,
        bgcolor: "#F8FAFC",
        boxShadow: "0 4px 24px #1C837933",
      }}
    >
      {isMobile && (
        <IconButton
          sx={{ position: "absolute", top: 12, left: 12 }}
          onClick={onClose}
        >
          <MenuIcon />
        </IconButton>
      )}
      <Avatar
        sx={{
          width: 70,
          height: 70,
          bgcolor: "#E5E7EB",
          mx: "auto",
          boxShadow: "0 2px 8px #317B7444",
        }}
      />
      <Typography
        variant="body1"
        color="#317B74"
        sx={{
          textAlign: "center",
          width: "100%",
          fontFamily: "Cairo",
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "1px",
          mt: 2,
        }}
      >
        welcome company name
      </Typography>
      {/* قائمة جانبية */}
      <Box sx={{ width: "100%", mt: 4 }}>
        <Box sx={{ px: 3 }}>
          <Link to="/home" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                py: 1.5,
                fontWeight: 700,
                color: "#317B74",
                fontFamily: "Cairo",
                borderRadius: 2,
                bgcolor: "#E5F6F3",
                mb: 1,
                textAlign: "center",
              }}
            >
              الرئيسية
            </Typography>
          </Link>
          <Link to="/opportunities" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                py: 1.5,
                fontWeight: 700,
                color: "#317B74",
                fontFamily: "Cairo",
                borderRadius: 2,
                bgcolor: "#E5F6F3",
                mb: 1,
                textAlign: "center",
              }}
            >
              الفرص
            </Typography>
          </Link>
          <Link to="/requests" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                py: 1.5,
                fontWeight: 700,
                color: "#317B74",
                fontFamily: "Cairo",
                borderRadius: 2,
                bgcolor: "#E5F6F3",
                mb: 1,
                textAlign: "center",
              }}
            >
              الطلبات
            </Typography>
          </Link>
          <Link to="/trainees" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                py: 1.5,
                fontWeight: 700,
                color: "#317B74",
                fontFamily: "Cairo",
                borderRadius: 2,
                bgcolor: "#E5F6F3",
                mb: 1,
                textAlign: "center",
              }}
            >
              المتدربين
            </Typography>
          </Link>
          <Link to="/distinguished" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                py: 1.5,
                fontWeight: 700,
                color: "#fff",
                fontFamily: "Cairo",
                borderRadius: 2,
                bgcolor: "#1C8379",
                mb: 1,
                textAlign: "center",
                border: "2px solid #1C8379",
              }}
            >
              المتميزين
            </Typography>
          </Link>
          <Link to="/account" style={{ textDecoration: "none" }}>
            <Typography
              sx={{
                py: 1.5,
                fontWeight: 700,
                color: "#317B74",
                fontFamily: "Cairo",
                borderRadius: 2,
                bgcolor: "#E5F6F3",
                mb: 1,
                textAlign: "center",
              }}
            >
              حسابي
            </Typography>
          </Link>
        </Box>
      </Box>
      <Box
        sx={{
          width: "100%",
          mt: 4,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Button
          variant="contained"
          sx={{
            borderRadius: 3,
            fontWeight: 900,
            width: "80%",
            fontFamily: "Cairo",
            fontSize: 18,
            bgcolor: "#317B74",
            boxShadow: "0 2px 8px #317B7444",
            py: 1.5,
            letterSpacing: "1px",
            color: "#fff",
            "&:hover": { bgcolor: "#245e5a" },
          }}
        >
          تسجيل الخروج
        </Button>
      </Box>
    </Card>
  );
}

// Card for distinguished student
function DistinguishedCard({
  studentName,
  description,
  trainingType,
  companyName,
  studentImg,
  rating,
  studentEmail,
}) {
  const isMobile = useMediaQuery("(max-width:700px)");

  const handleContact = () => {
    window.location.href = `mailto:${studentEmail}`;
  };

  return (
    <Card
      sx={{
        borderRadius: "20px",
        boxShadow: "0 4px 24px #1C837955",
        mb: 3,
        bgcolor: "#F8FAFC",
        p: isMobile ? 2 : 3,
        fontFamily: "Cairo, sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        border: "1.5px solid #E5F6F3",
        transition: "box-shadow 0.2s",
        "&:hover": { boxShadow: "0 8px 32px #1C837988" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        {/* صورة الطالب */}
        <Avatar
          src={studentImg}
          sx={{
            width: isMobile ? 56 : 72,
            height: isMobile ? 56 : 72,
            bgcolor: "#E5E7EB",
            boxShadow: "0 2px 8px #317B7444",
            ml: 2,
            border: "2px solid #1C8379",
          }}
        />
        {/* بيانات الطالب */}
        <Box sx={{ flex: 1, textAlign: "right" }}>
          <Typography
            fontWeight={900}
            color="#1C8379"
            sx={{
              fontFamily: "Cairo, sans-serif",
              mb: 0.5,
              textShadow: "0 2px 8px #1C837944",
              fontSize: {
                xs: "17px",
                sm: "19px",
                md: "24px",
                lg: "28px",
              },
            }}
          >
            {studentName}
          </Typography>
          <Typography
            color="#317B74"
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontSize: { xs: "13px", md: "16px" },
              fontWeight: 700,
              mb: 0.5,
            }}
          >
            الشركة المقيمة:{" "}
            <span style={{ color: "#1C8379", fontWeight: 700 }}>{companyName}</span>
          </Typography>
          <Typography
            color="#245e5a"
            sx={{
              fontFamily: "Cairo, sans-serif",
              fontSize: { xs: "13px", md: "16px" },
              fontWeight: 700,
              mb: 0.5,
            }}
          >
            نوع التدريب: <span style={{ color: "#317B74" }}>{trainingType}</span>
          </Typography>
          {/* التقييم */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
            <Typography
              fontWeight={700}
              color="#434E58"
              sx={{
                fontFamily: "Cairo, sans-serif",
                fontSize: isMobile ? "13px" : "16px",
                minWidth: 70,
              }}
            >
              التقييم:
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  style={{
                    color: i < rating ? "#FFD700" : "#E0E0E0",
                    fontSize: "22px",
                    filter:
                      i < rating ? "drop-shadow(0 2px 4px #FFD70088)" : "none",
                  }}
                >
                  ★
                </span>
              ))}
            </Box>
          </Box>
        </Box>
        {/* زر التواصل */}
        <Box sx={{ minWidth: 100, textAlign: "left" }}>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#1C8379",
              color: "#fff",
              borderRadius: "10px",
              fontFamily: "Cairo, sans-serif",
              fontWeight: "bold",
              px: 3,
              py: 1,
              fontSize: { xs: "13px", md: "16px" },
              boxShadow: "0 2px 8px #1C837933",
              "&:hover": { bgcolor: "#317B74" },
              minWidth: 100,
            }}
            onClick={handleContact}
          >
            تواصل
          </Button>
        </Box>
      </Box>
      {/* وصف التقييم */}
      <Typography
        color="#434E58"
        sx={{
          fontFamily: "Cairo, sans-serif",
          mt: 1,
          opacity: 0.95,
          fontSize: { xs: "13px", md: "15px" },
          textAlign: "right",
          bgcolor: "#E5F6F3",
          p: 2,
          borderRadius: 2,
          fontWeight: 500,
        }}
      >
        {description}
      </Typography>
    </Card>
  );
}

export default function DistinguishedPage() {
  const perPage = 5;
  const total = 20;
  const [page, setPage] = React.useState(1);

  // حالة البحث
  const [search, setSearch] = React.useState("");

  // مصفوفة المتميزين مع حالة كل متميز
  const [distinguished, setDistinguished] = React.useState(
    Array.from({ length: total }, (_, i) => ({
      id: i + 1,
      studentName: `اسم الطالب ${i + 1}`,
      trainingType: ["حضوري", "عن بعد", "مختلط"][i % 3],
      companyName: `شركة التقييم ${i + 1}`,
      studentImg: "",
      rating: Math.floor(Math.random() * 3) + 3,
      studentEmail: `student${i + 1}@example.com`,
      description: "وصف مختصر للتقييم من الشركة يظهر هنا ويمكن تعديله حسب الداتا.",
    }))
  );

  React.useEffect(() => {
    fetch("http://localhost:8000/api/distinguished")
      .then((res) => res.json())
      .then((data) => setDistinguished(data));
  }, []);

  // فلترة حسب البحث باسم الطالب
  const filtered = distinguished.filter((item) =>
    item.studentName.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = Math.ceil(filtered.length / perPage);
  const toShow = filtered.slice((page - 1) * perPage, page * perPage);

  const isMobile = useMediaQuery("(max-width:1658px)");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        py: 4,
        px: { xs: 0.5, md: 2 },
        fontFamily: "Cairo, system-ui, sans-serif",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: { xs: 0.5, md: 4 },
      }}
    >
      {/* زر الهامبرغر في الشاشات الصغيرة */}
      {isMobile && (
        <IconButton
          sx={{
            position: "fixed",
            top: 24,
            right: 24,
            zIndex: 1300,
            bgcolor: "#317B74",
            color: "#fff",
            "&:hover": { bgcolor: "#245e5a" },
          }}
          onClick={() => setSidebarOpen(true)}
        >
          <MenuIcon fontSize="large" />
        </IconButton>
      )}

      {/* السايدبار في الشاشات الكبيرة فقط */}
      {!isMobile && (
        <Box
          sx={{
            flex: "0 0 220px",
            maxWidth: 240,
            minWidth: 180,
            mr: 0,
            position: "sticky",
            top: 32,
            height: "fit-content",
          }}
        >
          <Sidebar />
        </Box>
      )}

      {/* Drawer للسايدبار في الشاشات الصغيرة */}
      <Drawer
        anchor="right"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            bgcolor: "#fff",
            borderRadius: 0,
            boxShadow: 3,
          },
        }}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </Drawer>

      {/* المحتوى الرئيسي */}
      <Box
        sx={{
          flex: "1 1 0",
          maxWidth: 1250,
          minWidth: { xs: "100%", md: "0" },
          mx: "auto",
        }}
      >
        {/* العنوان */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            mt: 0,
            position: "relative",
            px: { xs: 1, md: 3 },
          }}
        >
          <Typography
            variant="h4"
            fontWeight={900}
            color="#317B74"
            sx={{
              textAlign: "center",
              fontFamily: "Cairo",
              letterSpacing: "1px",
              flex: 1,
              fontSize: {
                xs: "20px",
                sm: "24px",
                md: "32px",
                lg: "40px",
              },
              "@media (max-width:350px)": {
                fontSize: "15px",
              },
              transition: "font-size 0.2s",
              textShadow: "0 2px 8px #0001",
            }}
          >
            قائمة المتميزين
          </Typography>
        </Box>

        {/* فلتر وسيرش بمحاذاة أقصى اليمين */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 2,
            mb: 4,
            px: { xs: 1, md: 3 },
            direction: "rtl",
          }}
        >
          {/* فلتر الحالة */}
          <Box sx={{ minWidth: 150 }}>
            <select
              style={{
                width: "140px",
                padding: "12px 18px",
                borderRadius: "12px",
                border: "none",
                fontFamily: "Cairo",
                fontSize: "17px",
                fontWeight: "bold",
                color: "#fff",
                background: "linear-gradient(90deg,#1C8379 60%,#317B74 100%)",
                boxShadow: "0 2px 12px #1C837933",
                outline: "none",
                textAlign: "right",
                cursor: "pointer",
                transition: "box-shadow 0.2s",
              }}
            >
              <option
                value=""
                style={{ color: "#317B74", background: "#fff" }}
              >
                كل الحالات
              </option>
              <option
                value="active"
                style={{ color: "#317B74", background: "#fff" }}
              >
                نشط
              </option>
              <option
                value="inactive"
                style={{ color: "#317B74", background: "#fff" }}
              >
                غير نشط
              </option>
            </select>
          </Box>
          {/* سيرش */}
          <Box sx={{ width: 260 }}>
            <input
              type="text"
              placeholder="ابحث عن متميز..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 18px",
                borderRadius: "12px",
                border: "none",
                fontFamily: "Cairo",
                fontSize: "17px",
                fontWeight: "bold",
                color: "#317B74",
                background: "linear-gradient(90deg,#F8FAFC 70%,#E5F6F3 100%)",
                boxShadow: "0 2px 12px #1C837933",
                outline: "none",
                textAlign: "right",
                transition: "box-shadow 0.2s",
              }}
            />
          </Box>
        </Box>

        <Stack spacing={3}>
          {toShow.map((item) => (
            <DistinguishedCard
              key={item.id}
              studentName={item.studentName}
              description={item.description}
              trainingType={item.trainingType}
              companyName={item.companyName}
              studentImg={item.studentImg}
              rating={item.rating}
              studentEmail={item.studentEmail}
            />
          ))}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              py: 2,
              bgcolor: "#fff",
              borderRadius: 3,
              boxShadow: "0 2px 8px #0001",
              mt: 2,
            }}
          >
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, val) => setPage(val)}
              siblingCount={1}
              boundaryCount={1}
              color="primary"
              shape="rounded"
              sx={{
                "& .MuiPaginationItem-root": {
                  fontFamily: "Cairo",
                  fontWeight: 700,
                  fontSize: { xs: "15px", md: "18px" },
                  color: "#317B74",
                  "&.Mui-selected": {
                    bgcolor: "#1C8379",
                    color: "#fff",
                  },
                },
              }}
            />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}