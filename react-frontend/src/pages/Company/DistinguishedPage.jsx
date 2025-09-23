import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import useMediaQuery from "@mui/material/useMediaQuery";


function DistinguishedCard({ studentName, description, trainingType, companyName, studentImg, rating, studentEmail }) {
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
        bgcolor: "#fff", 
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
      <Box sx={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 2 }}>
        <Avatar src={studentImg} sx={{ width: isMobile ? 56 : 72, height: isMobile ? 56 : 72, border: "2px solid #1C8379" }} />
        <Box sx={{ flex: 1, textAlign: "right" }}>
          <Typography fontWeight={900} color="#1C8379" sx={{ fontSize: { xs: "17px", md: "24px" } }}>
            {studentName}
          </Typography>
          <Typography color="#317B74" sx={{ fontSize: { xs: "13px", md: "16px" }, fontWeight: 700 }}>
            الشركة المقيمة: <span style={{ color: "#1C8379" }}>{companyName}</span>
          </Typography>
          <Typography color="#245e5a" sx={{ fontSize: { xs: "13px", md: "16px" }, fontWeight: 700 }}>
            نوع التدريب: <span>{trainingType}</span>
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
            <Typography fontWeight={700} color="#434E58" sx={{ fontSize: isMobile ? "13px" : "16px" }}>
              التقييم:
            </Typography>
            <Box>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: i < rating ? "#FFD700" : "#E0E0E0", fontSize: "22px" }}>★</span>
              ))}
            </Box>
          </Box>
        </Box>
        <Box>
          <Button
            variant="contained"
            sx={{
              bgcolor: "#1C8379 !important",
              color: "#fff !important",
              borderRadius: "10px",
              fontWeight: "bold",
              px: 3,
              py: 1,
              fontSize: { xs: "13px", md: "16px" },
              boxShadow: '0 1px 4px #1C837933',
              transition: 'background 0.2s',
              '&:hover': { bgcolor: '#E5F6F3 !important', color: '#1C8379 !important' },
            }}
            onClick={handleContact}
          >
            تواصل
          </Button>
        </Box>
      </Box>
      <Typography color="#434E58" sx={{ mt: 1, fontSize: { xs: "13px", md: "15px" }, bgcolor: "#F8FAFC", p: 2, borderRadius: 2 }}>
        {description}
      </Typography>
    </Card>
  );
}



export default function DistinguishedPage() {
  const perPage = 5;
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const [distinguished, setDistinguished] = React.useState(
    Array.from({ length: 20 }, (_, i) => ({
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

  // ملاحظة: أخطاء الـ fetch في الـ console سببها أن الباك اند لا يعمل أو يرفض الاتصال
  // هذا الكود سيعمل بشكل صحيح عند تشغيل السيرفر المحلي للباك اند
  React.useEffect(() => {
    fetch("http://localhost:8000/api/distinguished" )
      .then((res) => {
        if (!res.ok) { throw new Error('Network response was not ok'); }
        return res.json();
      })
      .then((data) => setDistinguished(data))
      .catch(error => console.error("Fetch error:", error)); // لإظهار الخطأ بشكل أوضح
  }, []);

  const filtered = distinguished.filter((item) =>
    item.studentName.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = Math.ceil(filtered.length / perPage);
  const toShow = filtered.slice((page - 1) * perPage, page * perPage);


  return (
  
  <Box sx={{ maxWidth: 1250, width: '100%', mx: "auto", bgcolor: "#E9F8F6", minHeight: '100vh' }}>
      <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ textAlign: "center", fontFamily: "Cairo", mb: 3, fontSize: { xs: "24px", md: "40px" } }}>
        قائمة المتميزين
      </Typography>

      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: "center", justifyContent: "flex-start", gap: 2, mb: 4, px: { xs: 1, md: 3 } }}>
        <select style={{ width: "140px", padding: "12px 18px", borderRadius: "12px", border: "none", fontFamily: "Cairo", fontSize: "17px", fontWeight: "bold", color: "#fff", background: "linear-gradient(90deg,#1C8379 60%,#317B74 100%)" }}>
          <option value="" style={{ color: "#317B74", background: "#fff" }}>كل الحالات</option>
          <option value="active" style={{ color: "#317B74", background: "#fff" }}>نشط</option>
          <option value="inactive" style={{ color: "#317B74", background: "#fff" }}>غير نشط</option>
        </select>
        <input type="text" placeholder="ابحث عن متميز..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 260, padding: "12px 18px", borderRadius: "12px", border: "none", fontFamily: "Cairo", fontSize: "17px", fontWeight: "bold", color: "#317B74", background: "#F8FAFC", boxShadow: "0 2px 12px #1C837933" }} />
      </Box>

      <Stack spacing={3}>
        {toShow.map((item) => (
          <DistinguishedCard key={item.id} {...item} />
        ))}
        <Box sx={{ display: "flex", justifyContent: "center", py: 2, bgcolor: "#fff", borderRadius: 3, boxShadow: "0 2px 8px #0001", mt: 2 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, val) => setPage(val)}
            shape="rounded"
            sx={{
              "& .MuiPaginationItem-root": {
                fontFamily: "Cairo",
                fontWeight: 700,
                color: "#1C8379",
              },
              "& .Mui-selected": {
                bgcolor: "#1C8379 !important",
                color: "#fff !important",
              },
            }}
          />
        </Box>
      </Stack>
    </Box>
  );
}
