import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import useMediaQuery from "@mui/material/useMediaQuery";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import { useEffect, useState } from "react";

function DistinguishedCard({ studentName, description, trainingType, companyName, studentImg, rating, studentEmail }) {
  const isMobile = useMediaQuery("(max-width:700px)");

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
        <Avatar src={studentImg} sx={{ width: isMobile ? 56 : 72, height: isMobile ? 56 : 72, border: "2px solid #FF9D01" }} />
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
            color="primary"
            onClick={() => window.open(`mailto:${studentEmail}`, "_blank")}
            sx={{
              bgcolor: "#1C8379",
              color: "#fff",
              fontFamily: "Cairo",
              fontWeight: 700,
              borderRadius: 2,
              px: 4,
              py: 1,
              boxShadow: "0 2px 8px #1C837933",
              "&:hover": { bgcolor: "#15645d" },
            }}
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

export default function StudentDistinguishedPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState(""); // إضافة فلتر نوع التدريب

  // عدد العناصر في كل صفحة
  const pageSize = 5;

  useEffect(() => {
    // محاكاة جلب البيانات من API
    // يمكن استبدالها لاحقاً بـ API call حقيقي
    
    // بيانات تجريبية للطلاب المتميزين
    const sampleStudents = [
      {
        id: 1,
        studentName: "أحمد محمد الخالدي",
        email: "ahmed.khalidi@example.com",
        studentImg: "",
        companyName: "شركة التكنولوجيا المتقدمة",
        trainingType: "تطوير الويب",
        rating: 5,
        feedback: "طالب متميز جداً أظهر مهارات عالية في تطوير تطبيقات الويب باستخدام React و Node.js. كان ملتزماً بالمواعيد ومتعاوناً مع الفريق."
      },
      {
        id: 2,
        studentName: "سارة عبد الرحمن النجار",
        email: "sara.najjar@example.com",
        studentImg: "",
        companyName: "شركة الإبداع الرقمي",
        trainingType: "تصميم واجهات المستخدم",
        rating: 5,
        feedback: "مصممة موهوبة تمتلك حساً فنياً عالياً. أنجزت مشاريع تصميم متميزة وتفاعلت بإيجابية مع ملاحظات العملاء."
      },
      {
        id: 3,
        studentName: "محمد أسامة القدسي",
        email: "mohammed.qudsi@example.com",
        studentImg: "",
        companyName: "مؤسسة الحماية الإلكترونية",
        trainingType: "الأمن السيبراني",
        rating: 4,
        feedback: "طالب جاد ومجتهد في مجال الأمن السيبراني. أظهر فهماً عميقاً لمفاهيم الحماية وتطبيق أفضل الممارسات الأمنية."
      },
      {
        id: 4,
        studentName: "فاطمة يوسف أبو شمالة",
        email: "fatima.shamala@example.com",
        studentImg: "",
        companyName: "شركة الحلول الذكية",
        trainingType: "تطوير التطبيقات المحمولة",
        rating: 5,
        feedback: "مطورة ممتازة للتطبيقات المحمولة. طورت تطبيقات مبتكرة باستخدام Flutter وأظهرت قدرة على حل المشكلات المعقدة."
      },
      {
        id: 5,
        studentName: "عمر حسني الدحدوح",
        email: "omar.dahdooh@example.com",
        studentImg: "",
        companyName: "مركز المعلومات التقني",
        trainingType: "إدارة قواعد البيانات",
        rating: 4,
        feedback: "متخصص في إدارة قواعد البيانات مع خبرة جيدة في SQL وOptimization. كان منظماً ودقيقاً في عمله."
      },
      {
        id: 6,
        studentName: "نور الدين عماد صيام",
        email: "noureddine.siyam@example.com",
        studentImg: "",
        companyName: "وكالة التسويق الإبداعي",
        trainingType: "التسويق الرقمي",
        rating: 5,
        feedback: "مسوق رقمي مبدع نجح في تطوير حملات تسويقية مؤثرة على وسائل التواصل الاجتماعي وحقق نتائج ممتازة."
      },
      {
        id: 7,
        studentName: "رنا خليل المصري",
        email: "rana.masri@example.com",
        studentImg: "",
        companyName: "معهد الذكاء الاصطناعي",
        trainingType: "الذكاء الاصطناعي",
        rating: 5,
        feedback: "باحثة متميزة في مجال الذكاء الاصطناعي. عملت على مشاريع Machine Learning معقدة وحققت نتائج مبهرة."
      },
      {
        id: 8,
        studentName: "يوسف ماهر الحلبي",
        email: "yousef.halabi@example.com",
        studentImg: "",
        companyName: "شركة الاستشارات الإدارية",
        trainingType: "إدارة المشاريع",
        rating: 4,
        feedback: "مدير مشاريع منظم وفعال. أظهر مهارات قيادية جيدة وقدرة على إدارة الفرق وتنسيق المهام بكفاءة."
      },
      {
        id: 9,
        studentName: "هالة سمير البرغوثي",
        email: "hala.barghouti@example.com",
        studentImg: "",
        companyName: "مركز البيانات والإحصاء",
        trainingType: "تحليل البيانات",
        rating: 5,
        feedback: "محللة بيانات متفوقة تمتلك مهارات عالية في Python وR. قدمت تحليلات قيمة ساعدت في اتخاذ قرارات مهمة."
      },
      {
        id: 10,
        studentName: "كريم وليد النتشة",
        email: "kareem.natsheh@example.com",
        studentImg: "",
        companyName: "استوديو الألعاب الرقمية",
        trainingType: "تطوير الألعاب",
        rating: 4,
        feedback: "مطور ألعاب مبدع نجح في تطوير ألعاب تفاعلية مسلية باستخدام Unity. أظهر شغفاً كبيراً بالتطوير."
      },
      {
        id: 11,
        studentName: "لينا فادي الشوا",
        email: "lina.shawa@example.com",
        studentImg: "",
        companyName: "شركة الاتصالات المتطورة",
        trainingType: "الشبكات والاتصالات",
        rating: 4,
        feedback: "مهندسة شبكات كفؤة أظهرت فهماً عميقاً لبروتوكولات الشبكة وتقنيات الاتصال. عملت بمهنية عالية."
      },
      {
        id: 12,
        studentName: "حسام عزت المقادمة",
        email: "hussam.moqadma@example.com",
        studentImg: "",
        companyName: "وكالة المحتوى الرقمي",
        trainingType: "إدارة المحتوى",
        rating: 5,
        feedback: "مدير محتوى إبداعي نجح في إنتاج محتوى جذاب وهادف. أظهر مهارات تحريرية ممتازة وفهماً عميقاً لاحتياجات الجمهور."
      }
    ];

    try {
      // fetch("/api/student/distinguished", {
      //   headers: {
      //     Authorization: `Bearer ${localStorage.getItem("token")}`
      //   }
      // })
      //   .then(res => res.json())
      //   .then(data => {
      //     console.log("بيانات المتميزين من الباكند:", data);
      //     setStudents(data);
      //   });
      
      // استخدام البيانات التجريبية مؤقتاً
      setStudents(sampleStudents);
    } catch (error) {
      console.error("Error fetching distinguished students:", error);
      setStudents(sampleStudents);
    }
  }, []);  // فلترة الطلاب حسب البحث ونوع التدريب
  const filtered = students.filter(s => {
    const matchesSearch = search === "" || 
      s.studentName?.toLowerCase().includes(search.toLowerCase()) ||
      s.companyName?.toLowerCase().includes(search.toLowerCase());
    
    const matchesType = filterType === "" || 
      (s.trainingType || s.opportunityTitle)?.toLowerCase().includes(filterType.toLowerCase());
    
    return matchesSearch && matchesType;
  });

  // حساب عدد الصفحات
  const pageCount = Math.ceil(filtered.length / pageSize);

  // الطلاب المعروضين في الصفحة الحالية
  const toShow = filtered.slice((page - 1) * pageSize, page * pageSize);

  // استخراج أنواع التدريب الفريدة
  const trainingTypes = [...new Set(students.map(s => s.trainingType || s.opportunityTitle).filter(Boolean))];

  useEffect(() => {
    // محاكاة جلب البيانات من API
    // يمكن استبدالها لاحقاً بـ API call حقيقي
    
    // استخدام البيانات التجريبية مؤقتاً
    setStudents([
      {
        id: 1,
        studentName: "أحمد محمد الخالدي",
        email: "ahmed.khalidi@example.com",
        studentImg: "",
        companyName: "شركة التكنولوجيا المتقدمة",
        trainingType: "تطوير الويب",
        rating: 5,
        feedback: "طالب متميز جداً أظهر مهارات عالية في تطوير تطبيقات الويب باستخدام React و Node.js. كان ملتزماً بالمواعيد ومتعاوناً مع الفريق."
      },
      {
        id: 2,
        studentName: "سارة عبد الرحمن النجار",
        email: "sara.najjar@example.com",
        studentImg: "",
        companyName: "شركة الإبداع الرقمي",
        trainingType: "تصميم واجهات المستخدم",
        rating: 5,
        feedback: "مصممة موهوبة تمتلك حساً فنياً عالياً. أنجزت مشاريع تصميم متميزة وتفاعلت بإيجابية مع ملاحظات العملاء."
      },
      {
        id: 3,
        studentName: "محمد أسامة القدسي",
        email: "mohammed.qudsi@example.com",
        studentImg: "",
        companyName: "مؤسسة الحماية الإلكترونية",
        trainingType: "الأمن السيبراني",
        rating: 4,
        feedback: "طالب جاد ومجتهد في مجال الأمن السيبراني. أظهر فهماً عميقاً لمفاهيم الحماية وتطبيق أفضل الممارسات الأمنية."
      },
      {
        id: 4,
        studentName: "فاطمة يوسف أبو شمالة",
        email: "fatima.shamala@example.com",
        studentImg: "",
        companyName: "شركة الحلول الذكية",
        trainingType: "تطوير التطبيقات المحمولة",
        rating: 5,
        feedback: "مطورة ممتازة للتطبيقات المحمولة. طورت تطبيقات مبتكرة باستخدام Flutter وأظهرت قدرة على حل المشكلات المعقدة."
      },
      {
        id: 5,
        studentName: "عمر حسني الدحدوح",
        email: "omar.dahdooh@example.com",
        studentImg: "",
        companyName: "مركز المعلومات التقني",
        trainingType: "إدارة قواعد البيانات",
        rating: 4,
        feedback: "متخصص في إدارة قواعد البيانات مع خبرة جيدة في SQL وOptimization. كان منظماً ودقيقاً في عمله."
      },
      {
        id: 6,
        studentName: "نور الدين عماد صيام",
        email: "noureddine.siyam@example.com",
        studentImg: "",
        companyName: "وكالة التسويق الإبداعي",
        trainingType: "التسويق الرقمي",
        rating: 5,
        feedback: "مسوق رقمي مبدع نجح في تطوير حملات تسويقية مؤثرة على وسائل التواصل الاجتماعي وحقق نتائج ممتازة."
      },
      {
        id: 7,
        studentName: "رنا خليل المصري",
        email: "rana.masri@example.com",
        studentImg: "",
        companyName: "معهد الذكاء الاصطناعي",
        trainingType: "الذكاء الاصطناعي",
        rating: 5,
        feedback: "باحثة متميزة في مجال الذكاء الاصطناعي. عملت على مشاريع Machine Learning معقدة وحققت نتائج مبهرة."
      },
      {
        id: 8,
        studentName: "يوسف ماهر الحلبي",
        email: "yousef.halabi@example.com",
        studentImg: "",
        companyName: "شركة الاستشارات الإدارية",
        trainingType: "إدارة المشاريع",
        rating: 4,
        feedback: "مدير مشاريع منظم وفعال. أظهر مهارات قيادية جيدة وقدرة على إدارة الفرق وتنسيق المهام بكفاءة."
      },
      {
        id: 9,
        studentName: "هالة سمير البرغوثي",
        email: "hala.barghouti@example.com",
        studentImg: "",
        companyName: "مركز البيانات والإحصاء",
        trainingType: "تحليل البيانات",
        rating: 5,
        feedback: "محللة بيانات متفوقة تمتلك مهارات عالية في Python وR. قدمت تحليلات قيمة ساعدت في اتخاذ قرارات مهمة."
      },
      {
        id: 10,
        studentName: "كريم وليد النتشة",
        email: "kareem.natsheh@example.com",
        studentImg: "",
        companyName: "استوديو الألعاب الرقمية",
        trainingType: "تطوير الألعاب",
        rating: 4,
        feedback: "مطور ألعاب مبدع نجح في تطوير ألعاب تفاعلية مسلية باستخدام Unity. أظهر شغفاً كبيراً بالتطوير."
      },
      {
        id: 11,
        studentName: "لينا فادي الشوا",
        email: "lina.shawa@example.com",
        studentImg: "",
        companyName: "شركة الاتصالات المتطورة",
        trainingType: "الشبكات والاتصالات",
        rating: 4,
        feedback: "مهندسة شبكات كفؤة أظهرت فهماً عميقاً لبروتوكولات الشبكة وتقنيات الاتصال. عملت بمهنية عالية."
      },
      {
        id: 12,
        studentName: "حسام عزت المقادمة",
        email: "hussam.moqadma@example.com",
        studentImg: "",
        companyName: "وكالة المحتوى الرقمي",
        trainingType: "إدارة المحتوى",
        rating: 5,
        feedback: "مدير محتوى إبداعي نجح في إنتاج محتوى جذاب وهادف. أظهر مهارات تحريرية ممتازة وفهماً عميقاً لاحتياجات الجمهور."
      }
    ]);
  }, []);

  return (
    <Box sx={{ maxWidth: 1250, width: '100%', mx: "auto", bgcolor: "#E9F8F6", minHeight: '100vh' }}>
      <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ textAlign: "center", fontFamily: "Cairo", mb: 3, fontSize: { xs: "24px", md: "40px" } }}>
        قائمة المتميزين
      </Typography>

      {/* Filters */}
      <Grid container spacing={2} sx={{ mb: 4, px: { xs: 1, md: 3 } }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ابحث عن طالب أو شركة..."
            value={search}
            onChange={(e) => { setPage(1); setSearch(e.target.value); }}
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
            value={filterType}
            onChange={(e) => { setPage(1); setFilterType(e.target.value); }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                fontFamily: "Cairo",
              }
            }}
          >
            <MenuItem value="">الكل</MenuItem>
            {trainingTypes.map(type => (
              <MenuItem key={type} value={type}>{type}</MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Stack spacing={3}>
        {toShow.map((item) => (
          <DistinguishedCard
            key={item.id || item.studentName + item.email}
            studentName={item.studentName}
            description={item.feedback}
            trainingType={item.trainingType || item.opportunityTitle}
            companyName={item.companyName}
            studentImg={item.studentImg}
            rating={item.rating}
            studentEmail={item.email}
          />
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