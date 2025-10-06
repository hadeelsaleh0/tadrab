import React, { useMemo, useState } from "react";
import {
  Box, Typography, TextField, MenuItem, Card, CardContent, 
  Button, Chip, Dialog, DialogTitle, DialogContent, DialogActions,
  Pagination, Grid, Avatar, InputAdornment
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const SAMPLE = [
  {
    id: 1,
    company: "TechPal",
    title: "متدرب تطوير واجهات",
    description:
      "المساعدة في بناء صفحات React وتطبيق معايير الوصول وتجارب المستخدم.",
    type: "وجاهي",
    duration: "3 أشهر",
    logo: "https://dummyimage.com/80x80/efefef/0f766e&text=T",
  },
  {
    id: 2,
    company: "Gazasoft",
    title: "متدرب علم بيانات",
    description:
      "تحليل بيانات وتصورات باستخدام Python وPandas لفرق المنتجات.",
    type: "أونلاين",
    duration: "شهرين",
    logo: "https://dummyimage.com/80x80/efefef/0f766e&text=G",
  },
  {
    id: 3,
    company: "DesignHive",
    title: "متدرب UI/UX",
    description:
      "بحث مستخدمين، رسم Wireframes، وإنشاء نماذج أولية تفاعلية.",
    type: "الاثنان معًا",
    duration: "6 أسابيع",
    logo: "https://dummyimage.com/80x80/efefef/0f766e&text=D",
  },
  {
    id: 4,
    company: "SecureNet",
    title: "متدرب أمن معلومات",
    description:
      "مساعدة الفريق في فحص الثغرات وكتابة تقارير المخاطر.",
    type: "وجاهي",
    duration: "8 أسابيع",
    logo: "https://dummyimage.com/80x80/efefef/0f766e&text=S",
  },
  {
    id: 5,
    company: "EduSpark",
    title: "متدرب تسويق رقمي",
    description:
      "إدارة محتوى السوشيال ومتابعة الحملات الإعلانية.",
    type: "أونلاين",
    duration: "شهر",
    logo: "https://dummyimage.com/80x80/efefef/0f766e&text=E",
  },
  {
    id: 6,
    company: "BuildIT",
    title: "متدرب DevOps",
    description:
      "أتمتة النشر ومراقبة الأنظمة باستخدام Docker وCI/CD.",
    type: "الاثنان معًا",
    duration: "3 أشهر",
    logo: "https://dummyimage.com/80x80/efefef/0f766e&text=B",
  },
];

function OpportunityCard({ item, onApply, onMore }) {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.15)" } }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
          <Avatar
            src={item.logo}
            sx={{ width: 60, height: 60, borderRadius: 2 }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontFamily: "Cairo", fontWeight: 700, mb: 0.5 }}>
              {item.company}
            </Typography>
            <Typography variant="body2" sx={{ color: "#666", mb: 1 }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ color: "#666", mb: 2, lineHeight: 1.6 }}>
              {item.description}
            </Typography>
            <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
              <Chip 
                label={`نوع التدريب: ${item.type}`} 
                size="small" 
                sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }}
              />
              <Chip 
                label={`المدة: ${item.duration}`} 
                size="small" 
                sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }}
              />
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                variant="contained"
                size="small"
                onClick={() => onApply(item)}
                sx={{
                  bgcolor: "#1C8379",
                  "&:hover": { bgcolor: "#15645d" },
                  fontFamily: "Cairo",
                  borderRadius: 2
                }}
              >
                تقديم
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onMore(item)}
                sx={{
                  borderColor: "#1C8379",
                  color: "#1C8379",
                  "&:hover": { bgcolor: "#E9F8F6", borderColor: "#1C8379" },
                  fontFamily: "Cairo",
                  borderRadius: 2
                }}
              >
                عرض المزيد
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

function OpportunityModal({ open, onClose, item, onApply }) {
  if (!item) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontFamily: "Cairo", fontWeight: 700 }}>
        تفاصيل الفرصة
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 3 }}>
          <Avatar
            src={item.logo}
            sx={{ width: 80, height: 80, borderRadius: 2 }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontFamily: "Cairo", fontWeight: 700, mb: 1 }}>
              {item.title}
            </Typography>
            <Typography variant="h6" sx={{ color: "#1C8379", fontFamily: "Cairo", fontWeight: 600, mb: 2 }}>
              {item.company}
            </Typography>
            <Typography variant="body1" sx={{ color: "#666", mb: 3, lineHeight: 1.8 }}>
              {item.description} هذا النص تجريبي ليوضح كيف سيظهر وصف الفرصة عند الضغط على عرض المزيد. يمكن لاحقًا استبداله بوصف أطول قادم من الـ API.
            </Typography>
            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip 
                label={`نوع التدريب: ${item.type}`} 
                sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }}
              />
              <Chip 
                label={`المدة: ${item.duration}`} 
                sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }}
              />
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button onClick={onClose} sx={{ fontFamily: "Cairo" }}>
          إغلاق
        </Button>
        <Button
          variant="contained"
          onClick={() => onApply(item)}
          sx={{
            bgcolor: "#1C8379",
            "&:hover": { bgcolor: "#15645d" },
            fontFamily: "Cairo"
          }}
        >
          تقديم
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function StudentOpportunityPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const itemsPerPage = 4;

  const filteredAll = useMemo(() => {
    return SAMPLE.filter((it) => {
      const byQ = q
        ? [it.company, it.title, it.description].some((f) => f.toLowerCase().includes(q.toLowerCase()))
        : true;
      const byType = !type || it.type === type;
      return byQ && byType;
    });
  }, [q, type]);

  const totalPages = Math.max(1, Math.ceil(filteredAll.length / itemsPerPage));
  const paged = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredAll.slice(start, end);
  }, [filteredAll, page]);

  function onApply(item) {
    alert(`تم إرسال طلبك إلى ${item.company} بخصوص: ${item.title}`);
    setOpen(false);
  }

  function onMore(item) {
    setSelected(item);
    setOpen(true);
  }

  return (
    <Box>
      {/* Header */}
      <Typography variant="h4" sx={{ fontFamily: "Cairo", fontWeight: 900, color: "#1C8379", mb: 4 }}>
        فرص التدريب
      </Typography>

      {/* Filters */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ابحث عن شركة أو عنوان الفرصة..."
            value={q}
            onChange={(e) => { setPage(1); setQ(e.target.value); }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                fontFamily: "Cairo",
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            select
            fullWidth
            label="نوع التدريب"
            value={type}
            onChange={(e) => { setPage(1); setType(e.target.value); }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                fontFamily: "Cairo",
              }
            }}
          >
            <MenuItem value="">الكل</MenuItem>
            <MenuItem value="وجاهي">وجاهي</MenuItem>
            <MenuItem value="أونلاين">أونلاين</MenuItem>
            <MenuItem value="الاثنان معًا">الاثنان معًا</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      {/* Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {paged.length ? (
          paged.map((item) => (
            <Grid item xs={12} key={item.id}>
              <OpportunityCard item={item} onApply={onApply} onMore={onMore} />
            </Grid>
          ))
        ) : (
          <Grid item xs={12}>
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Typography variant="h6" sx={{ color: "#666", fontFamily: "Cairo" }}>
                لا توجد نتائج مطابقة
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>

      {/* Pagination */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(event, newPage) => setPage(newPage)}
          color="primary"
          shape="rounded"
          sx={{
            "& .MuiPaginationItem-root": {
              color: '#1C8379',
              fontWeight: 600,
              fontFamily: "Cairo"
            },
            "& .Mui-selected": {
              bgcolor: '#1C8379 !important',
              color: '#fff'
            }
          }}
        />
      </Box>

      {/* Modal */}
      <OpportunityModal
        open={open}
        onClose={() => setOpen(false)}
        item={selected}
        onApply={onApply}
      />
    </Box>
  );
}