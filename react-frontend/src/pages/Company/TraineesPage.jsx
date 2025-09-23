import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Rating from "@mui/material/Rating";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Stack from "@mui/material/Stack"; // ✨✨ هذا هو السطر الذي تم إصلاحه ✨✨

// ... باقي الكود يبقى كما هو ...

const facultiesData = {
  "كلية الطب": ["الطب البشري"],
  "كلية الهندسة": ["الهندسة المدنية", "الهندسة المعمارية", "الهندسة الصناعية", "الهندسة الكهربائية", "الهندسة الميكانيكية", "الهندسة الحاسوبية", "الذكاء الاصطناعي", "هندسة النظم الذكية"],
  "كلية تكنولوجيا المعلومات": ["علم الحاسوب", "تطوير البرمجيات", "تكنولوجيا المعلومات", "حوسبة الويب", "الوسائط المتعددة", "الحوسبة المتنقلة"],
  "كلية العلوم": ["الكيمياء", "الرياضيات", "الفيزياء", "الأحياء", "علوم الأرض والبيئة", "الكيمياء الحيوية", "علوم البحار", "الإنتاج النباتي", "التكنولوجيا الحيوية", "رياضيات فرعي كمبيوتر"],
  "كلية العلوم الصحية": ["العلوم الطبية المخبرية", "البصريات", "العلاج الطبيعي", "تقنيات التصوير الطبي", "التغذية السريرية"],
  "كلية التمريض": ["التمريض", "القبالة"],
  "كلية الاقتصاد والعلوم الإدارية": ["المحاسبة (باللغة العربية)", "إدارة الأعمال (باللغة العربية)", "المحاسبة (باللغة الإنجليزية)", "إدارة الأعمال (باللغة الإنجليزية)", "التسويق والريادة والابتكار", "التسويق والتجارة الالكترونية", "العلوم السياسية والاعلام", "الاقتصاد والعلوم السياسية", "الاقتصاد فرعي الاحصاء التطبيقي", "المحاسبة فرعي تكنولوجيا المعلومات", "الاقتصاد الرقمي وتكنولوجيا المال", "العلوم المالية والمصرفية"],
  "كلية الشريعة والقانون": ["الشريعة الإسلامية", "الشريعة الاسلامية فرعي فتوى وتحكيم", "اصول الدين (عام)", "الشريعة والقانون", "الدعوة والاعلام"],
  "كلية الآداب": ["اللغة العربية", "اللغة العربية فرعي صحافة", "اللغة العربية فرعي التدقيق اللغوي", "اللغة الإنجليزية", "اللغة الانجليزية فرعي ترجمة", "اللغة الانجليزية فرعي صحافة واعلام", "الجغرافيا", "الجغرافيا (فرعي نظم المعلومات الجغرافية)", "الصحافة والاعلام", "الاعلام الرقمي", "الخدمة الاجتماعية", "التاريخ والآثار", "التاريخ فرعي الدراسات الاسرائيلية", "الصحافة والاعلام فرعي تكنولوجيا الاذاعة والتلفزيون"],
  "كلية التربية": ["تعليم اللغة العربية", "تعليم اللغة الانجليزية", "تعليم العلوم", "تعليم الرياضيات", "تعليم الاجتماعيات", "تعليم التربية الاسلامية", "المرحلة الاساسية", "الارشاد النفسي والتوجيه التربوي", "الكيمياء وأساليب تدريسها", "الفيزياء وأساليب تدريسها", "الاحياء وأساليب تدريسها", "الحاسوب وأساليب تدريسه", "اللغة العربية وأساليب تدريسها", "اللغة الإنجليزية وأساليب تدريسها", "التاريخ وأساليب تدريسه", "الجغرافيا وأساليب تدريسها", "الرياضيات وأساليب تدريسها"],
};


export default function TraineesPage() {
  const [trainees] = useState([
    { id: 1, opportunityTitle: "فرصة تدريب برمجة", studentName: "محمد أحمد", college: "الهندسة المدنية", universityId: "20210001", email: "mohammed@example.com" },
    { id: 2, opportunityTitle: "فرصة تسويق رقمي", studentName: "سارة علي", college: "المحاسبة (باللغة الإنجليزية)", universityId: "20210002", email: "sara@example.com" },
  ]);

  const [search, setSearch] = useState("");
  const [filterCollege, setFilterCollege] = useState("");

  const [open, setOpen] = useState(false);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [rating, setRating] = useState(0);
  const [description, setDescription] = useState("");
  const [certificate, setCertificate] = useState(null);

  const handleOpen = (trainee) => {
    setSelectedTrainee(trainee);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedTrainee(null);
    setRating(0);
    setDescription("");
    setCertificate(null);
  };

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setCertificate(event.target.files[0]);
    }
  };

  const handleSubmit = () => {
    console.log({
      traineeId: selectedTrainee.id,
      rating,
      description,
      certificate,
    });
    handleClose();
  };

  const filtered = trainees.filter(
    t =>
      t.studentName.toLowerCase().includes(search.toLowerCase()) &&
      (filterCollege === "" || t.college === filterCollege)
  );

  return (
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ mb: 4, textAlign: "center", fontFamily: "Cairo" }}>
        قائمة المتدربين
      </Typography>
      
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mb: 4, alignItems: "center", justifyContent: 'flex-start' }}>
        <select
          value={filterCollege}
          onChange={e => setFilterCollege(e.target.value)}
          style={{ minWidth: "220px", padding: "12px 18px", borderRadius: "12px", border: "none", fontFamily: "Cairo, sans-serif", fontSize: "16px", fontWeight: "bold", color: "#fff", backgroundColor: "#317B74", boxShadow: "0 2px 12px #1C837933", outline: "none", textAlign: "right", cursor: "pointer", appearance: "none", backgroundRepeat: 'no-repeat', backgroundPosition: 'left 1rem center', backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>" )`, paddingLeft: '2.5rem' }}
        >
          <option value="" style={{ color: "#317B74", background: "#fff" }}>جميع التخصصات</option>
          {Object.entries(facultiesData).map(([faculty, majors]) => (
            <optgroup key={faculty} label={faculty} style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold' }}>
              {majors.map(major => (
                <option key={major} value={major} style={{ color: "#317B74", background: "#fff", padding: '5px' }}>{major}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <input
          type="text"
          placeholder="ابحث باسم الطالب..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: 260, padding: "12px 18px", borderRadius: "12px", border: "none", fontFamily: "Cairo, sans-serif", fontSize: "16px", fontWeight: "bold", color: "#317B74", backgroundColor: "#fff", boxShadow: "0 2px 12px #1C837933", outline: "none", textAlign: "right" }}
        />
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: "0 2px 12px #1C837933" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>عنوان الفرصة</TableCell>
              <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>اسم الطالب</TableCell>
              <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>التخصص</TableCell>
              <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>الرقم الجامعي</TableCell>
              <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>الإيميل</TableCell>
              <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>تقييم</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map(t => (
              <TableRow key={t.id}>
                <TableCell>{t.opportunityTitle}</TableCell>
                <TableCell>{t.studentName}</TableCell>
                <TableCell>{t.college}</TableCell>
                <TableCell>{t.universityId}</TableCell>
                <TableCell>{t.email}</TableCell>
                <TableCell>
                  <Button onClick={() => handleOpen(t)} variant="contained" sx={{ bgcolor: "#1C8379", color: "#fff", borderRadius: 2, fontFamily: "Cairo", fontWeight: 700, '&:hover': { bgcolor: "#317B74" } }}>
                    تقييم
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: 4, boxShadow: '0 8px 32px #1C837955', bgcolor: '#F8FAFC' } }}
      >
        <DialogTitle sx={{ p: 3, pb: 1, position: 'relative' }}>
          <Typography variant="h5" fontWeight={900} color="#317B74" sx={{ fontFamily: "Cairo", textAlign: 'center' }}>
            تقييم المتدرب: {selectedTrainee?.studentName}
          </Typography>
          <IconButton onClick={handleClose} sx={{ position: 'absolute', top: 8, right: 8, color: '#317B74' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Stack spacing={3} alignItems="center">
            
            <Button
              component="label"
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              sx={{
                width: '100%',
                py: 1.5,
                fontFamily: 'Cairo',
                fontWeight: 700,
                fontSize: '16px',
                color: certificate ? '#fff' : '#1C8379',
                backgroundColor: certificate ? '#1C8379' : 'transparent',
                borderColor: '#1C8379',
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: certificate ? '#15645d' : '#e6f7f1',
                  borderColor: '#15645d',
                },
              }}
            >
              {certificate ? `تم اختيار: ${certificate.name}` : "رفع شهادة إتمام التدريب (PDF)"}
              <input type="file" hidden accept=".pdf" onChange={handleFileChange} />
            </Button>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <Typography fontWeight={700} color="#434E58" sx={{ fontFamily: "Cairo", mb: 1 }}>
                تقييم الأداء العام:
              </Typography>
              <Rating
                name="trainee-rating"
                value={rating}
                onChange={(event, newValue) => { setRating(newValue); }}
                size="large"
                sx={{ direction: 'ltr', '& .MuiRating-iconFilled': { color: '#FFD700' } }}
              />
            </Box>

            <TextField
              label="وصف التقييم وملاحظات الأداء"
              multiline
              rows={4}
              fullWidth
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  fontFamily: 'Cairo',
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#1C8379',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#1C8379',
                },
              }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, justifyContent: 'center', gap: 2 }}>
          <Button onClick={handleClose} sx={{ fontFamily: 'Cairo', fontWeight: 700, color: '#555' }}>
            إلغاء
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            sx={{
              bgcolor: "#1C8379",
              color: "#fff",
              fontFamily: "Cairo",
              fontWeight: 700,
              fontSize: '16px',
              px: 5,
              py: 1,
              borderRadius: 2,
              boxShadow: "0 2px 8px #1C837933",
              "&:hover": { bgcolor: "#15645d" },
            }}
          >
            تأكيد التقييم
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
