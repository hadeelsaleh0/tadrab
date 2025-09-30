import React, { useState, useEffect } from "react";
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
import Stack from "@mui/material/Stack";
import Pagination from "@mui/material/Pagination";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";


export default function TraineesPage() {
  const [trainees, setTrainees] = useState([]);
  const [search, setSearch] = useState("");
  const [filterMajor, setFilterMajor] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const [open, setOpen] = useState(false);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [rating, setRating] = useState(0);
  const [description, setDescription] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });
  const [editMode, setEditMode] = useState(false);
  const [editEvaluationId, setEditEvaluationId] = useState(null);

  useEffect(() => {
    fetch("/api/company/trainees", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log("trainees data:", data); // اطبع بيانات المتدربين هنا
        setTrainees(data);
      })
      .catch(err => console.error(err));
  }, []);

  // استخراج جميع التخصصات بدون تكرار
  const allMajors = [
    ...new Set(trainees.map(t => t.major).filter(Boolean))
  ];

  // فلترة حسب البحث والتخصص
  const filtered = trainees.filter(
    t =>
      (filterMajor === "" || t.major === filterMajor) &&
      (
        search === "" ||
        (t.studentName && t.studentName.toLowerCase().includes(search.toLowerCase())) ||
        (t.university_id_number && t.university_id_number.toString().includes(search))
      )
  );

  // تقسيم النتائج لصفحات
  const pageCount = Math.ceil(filtered.length / perPage);
  const pageRows = filtered.slice((page - 1) * perPage, page * perPage);

  const handleEditEvaluation = (trainee) => {
    setSelectedTrainee(trainee);
    setEditMode(true);
    setEditEvaluationId(trainee.evaluation?.evaluation_id);
    setRating(trainee.evaluation?.rating || 0);
    setDescription(trainee.evaluation?.feedback || "");
    setCertificate(null); // لا تملأ الشهادة القديمة
    setOpen(true);
  };

  const handleOpen = (trainee) => {
    setSelectedTrainee(trainee);
    setEditMode(false);
    setEditEvaluationId(null);
    setRating(0);
    setDescription("");
    setCertificate(null);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedTrainee(null);
    setRating(0);
    setDescription("");
    setCertificate(null);
    setLoading(false);
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const handleSnackbarClose = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const handleFileChange = (event) => {
    if (event.target.files.length > 0) {
      setCertificate(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!rating) {
      showSnackbar("يرجى تقييم المتدرب", "warning");
      return;
    }
    if (!description.trim()) {
      showSnackbar("يرجى إدخال وصف التقييم وملاحظات الأداء", "warning");
      return;
    }
    if (!editMode && !certificate) {
      showSnackbar("يرجى رفع شهادة إتمام التدريب (PDF)", "warning");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("student_id", selectedTrainee.student.id);
    formData.append("opportunity_id", selectedTrainee.opportunity_id || selectedTrainee.training_opportunity_id);
    formData.append("application_id", selectedTrainee.id);
    formData.append("rating", rating);
    formData.append("feedback", description);
    if (certificate) formData.append("certificate", certificate);

    try {
      let url, method;
      if (editMode) {
        url = `/api/company/evaluations/${editEvaluationId}/update`;
        method = "POST";
      } else {
        url = "/api/company/evaluations";
        method = "POST";
      }

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showSnackbar(editMode ? "تم تعديل التقييم بنجاح!" : "تم حفظ التقييم بنجاح!", "success");
        handleClose();
        // أعد تحميل المتدربين
        fetch("/api/company/trainees", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        })
          .then(res => res.json())
          .then(data => setTrainees(data));
      } else {
        showSnackbar(data.message || "حدث خطأ أثناء حفظ التقييم", "error");
      }
    } catch (err) {
      console.error("Error:", err);
      showSnackbar("حدث خطأ أثناء الاتصال بالخادم", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>
      <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ mb: 4, textAlign: "center", fontFamily: "Cairo" }}>
        قائمة المتدربين
      </Typography>
      
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mb: 4, alignItems: "center", justifyContent: 'flex-start' }}>
        <select
          value={filterMajor}
          onChange={e => { setFilterMajor(e.target.value); setPage(1); }}
          style={{
            minWidth: "180px",
            padding: "12px 18px",
            borderRadius: "12px",
            border: "none",
            fontFamily: "Cairo, sans-serif",
            fontSize: "16px",
            fontWeight: "bold",
            color: "#fff",
            backgroundColor: "#317B74",
            boxShadow: "0 2px 12px #1C837933",
            outline: "none",
            textAlign: "right",
            cursor: "pointer",
            appearance: "none",
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'left 1rem center',
            backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='white' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>" )`,
            paddingLeft: '2.5rem',
          }}
        >
          <option value="" style={{ color: "#317B74", background: "#fff" }}>جميع المتدربين</option>
          {allMajors.map((major, idx) => (
            <option key={idx} value={major} style={{ color: "#317B74", background: "#fff" }}>
              {major}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="ابحث باسم الطالب أو الرقم ..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          style={{
            width: 260,
            padding: "12px 18px",
            borderRadius: "12px",
            border: "none",
            fontFamily: "Cairo, sans-serif",
            fontSize: "16px",
            fontWeight: "bold",
            color: "#317B74",
            backgroundColor: "#fff",
            boxShadow: "0 2px 12px #1C837933",
            outline: "none",
            textAlign: "right"
          }}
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
              <TableCell>تقييم</TableCell>
              <TableCell>تعديل التقييم</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pageRows.map(t => (
              <TableRow key={t.id}>
                <TableCell>{t.opportunityTitle}</TableCell>
                <TableCell>{t.studentName}</TableCell>
                <TableCell>{t.major}</TableCell>
                <TableCell>{t.university_id_number}</TableCell>
                <TableCell>{t.email}</TableCell>
                <TableCell>
                  <Button
                    onClick={() => handleOpen(t)}
                    variant="contained"
                    disabled={t.hasEvaluation}
                    sx={{
                      bgcolor: t.hasEvaluation ? "#ccc" : "#1C8379",
                      color: "#fff",
                      borderRadius: 2,
                      fontFamily: "Cairo",
                      fontWeight: 700,
                      '&:hover': { bgcolor: t.hasEvaluation ? "#ccc" : "#317B74" }
                    }}
                  >
                    {t.hasEvaluation ? "تم التقييم" : "تقييم"}
                  </Button>
                </TableCell>
                <TableCell>
                  <Button
                    onClick={() => handleEditEvaluation(t)}
                    variant="outlined"
                    disabled={!t.hasEvaluation}
                    sx={{
                      color: t.hasEvaluation ? "#1C8379" : "#ccc",
                      borderColor: t.hasEvaluation ? "#1C8379" : "#ccc",
                      fontFamily: "Cairo",
                      fontWeight: 700,
                      borderRadius: 2,
                      '&:hover': { borderColor: "#317B74", background: "#e6f7f1" }
                    }}
                  >
                    تعديل التقييم
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {pageRows.length === 0 && (
        <Typography color="error" sx={{ textAlign: "center", mt: 4 }}>
          لا يوجد متدربين لعرضهم
        </Typography>
      )}

      <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
        <Pagination count={pageCount} page={page} onChange={(_, val) => setPage(val)} color="primary" shape="rounded"
          sx={{
            '& .MuiPaginationItem-root': { color: '#1C8379', fontWeight: 600, fontFamily: "Cairo" },
            '& .Mui-selected': { bgcolor: '#1C8379 !important', color: '#fff' }
          }}
        />
      </Box>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{ sx: { borderRadius: 4, boxShadow: '0 8px 32px #1C837955', bgcolor: '#F8FAFC' } }}
      >
        <DialogTitle sx={{ p: 3, pb: 1, position: 'relative' }}>
          <Typography variant="inherit" fontWeight={900} color="#317B74" sx={{ fontFamily: "Cairo", textAlign: 'center' }}>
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
                sx={{
                  direction: 'rtl', // هذا السطر يجعل اتجاه التقييم من اليمين لليسار
                  '& .MuiRating-iconFilled': { color: '#FFD700' }
                }}
                dir="rtl" // أضف هذا السطر أيضاً
              />
            </Box>

            <TextField
              label="وصف التقييم وملاحظات الأداء"
              multiline
              rows={4}
              fullWidth
              required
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
            disabled={loading}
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
              "&:disabled": { bgcolor: "#ccc" },
            }}
          >
            {loading ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={20} sx={{ color: '#fff' }} />
                <span>جاري الحفظ...</span>
              </Box>
            ) : (
              editMode ? "حفظ التعديل" : "تأكيد التقييم"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity={snackbar.severity}
          sx={{ 
            fontFamily: 'Cairo',
            fontSize: '16px',
            fontWeight: 600,
            minWidth: '300px'
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
