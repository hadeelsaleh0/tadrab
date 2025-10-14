import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  Grid,
  Chip,
  InputAdornment,
  MenuItem,
  Pagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  CircularProgress,
  Snackbar, // ← إضافة
  Alert,    // ← إضافة
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import EditIcon from "@mui/icons-material/Edit";

// ← الكليات والتخصصات نفس بيانات فورم الطلاب
const collegeMajors = {
  "كلية الطب": ["الطب البشري"],
  "كلية الهندسة": [
    "الهندسة المدنية",
    "الهندسة المعمارية",
    "الهندسة الصناعية",
    "الهندسة الكهربائية",
    "الهندسة الميكانيكية",
    "الهندسة الحاسوبية",
    "الذكاء الاصطناعي",
    "هندسة النظم الذكية",
  ],
  "كلية تكنولوجيا المعلومات": [
    "علم الحاسوب",
    "تطوير البرمجيات",
    "تكنولوجيا المعلومات",
    "حوسبة الويب",
    "الوسائط المتعددة",
    "الحوسبة المتنقلة",
  ],
  "كلية العلوم": [
    "الكيمياء",
    "الرياضيات",
    "الفيزياء",
    "الأحياء",
    "علوم الأرض والبيئة",
    "الكيمياء الحيوية",
    "علوم البحار",
    "الإنتاج النباتي",
    "التكنولوجيا الحيوية",
    "رياضيات فرعي كمبيوتر",
  ],
  "كلية العلوم الصحية": [
    "العلوم الطبية المخبرية",
    "البصريات",
    "العلاج الطبيعي",
    "تقنيات التصوير الطبي",
    "التغذية السريرية",
  ],
  "كلية التمريض": ["التمريض", "القبالة"],
  "كلية الاقتصاد والعلوم الإدارية": [
    "المحاسبة (باللغة العربية)",
    "إدارة الأعمال (باللغة العربية)",
    "المحاسبة (باللغة الإنجليزية)",
    "إدارة الأعمال (باللغة الإنجليزية)",
    "التسويق والريادة والابتكار",
    "التسويق والتجارة الالكترونية",
    "العلوم السياسية والاعلام",
    "الاقتصاد والعلوم السياسية",
    "الاقتصاد فرعي الاحصاء التطبيقي",
    "المحاسبة فرعي تكنولوجيا المعلومات",
    "الاقتصاد الرقمي وتكنولوجيا المال",
    "العلوم المالية والمصرفية",
  ],
  "كلية الشريعة والقانون": [
    "الشريعة الإسلامية",
    "الشريعة الاسلامية فرعي فتوى وتحكيم",
    "اصول الدين (عام)",
    "الشريعة والقانون",
    "الدعوة والاعلام",
  ],
  "كلية الآداب": [
    "اللغة العربية",
    "اللغة العربية فرعي صحافة",
    "اللغة العربية فرعي التدقيق اللغوي",
    "اللغة الإنجليزية",
    "اللغة الانجليزية فرعي ترجمة",
    "اللغة الانجليزية فرعي صحافة واعلام",
    "الجغرافيا",
    "الجغرافيا (فرعي نظم المعلومات الجغرافية)",
    "الصحافة والاعلام",
    "الاعلام الرقمي",
    "الخدمة الاجتماعية",
    "التاريخ والآثار",
    "التاريخ فرعي الدراسات الاسرائيلية",
    "الصحافة والاعلام فرعي تكنولوجيا الاذاعة والتلفزيون",
  ],
  "كلية التربية": [
    "تعليم اللغة العربية",
    "تعليم اللغة الانجليزية",
    "تعليم العلوم",
    "تعليم الرياضيات",
    "تعليم الاجتماعيات",
    "تعليم التربية الاسلامية",
    "المرحلة الاساسية",
    "الارشاد النفسي والتوجيه التربوي",
    "الكيمياء وأساليب تدريسها",
    "الفيزياء وأساليب تدريسها",
    "الاحياء وأساليب تدريسها",
    "الحاسوب وأساليب تدريسه",
    "اللغة العربية وأساليب تدريسها",
    "اللغة الإنجليزية وأساليب تدريسها",
    "التاريخ وأساليب تدريسه",
    "الجغرافيا وأساليب تدريسها",
    "الرياضيات وأساليب تدريسها",
  ],
};

export default function UniversityRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [majorFilter, setMajorFilter] = useState("");
  const [facultyFilter, setFacultyFilter] = useState(""); // ← فلتر الكلية
  const [currentPage, setCurrentPage] = useState(1);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' // success, error, warning, info
  });
  const itemsPerPage = 4;

  // ← جلب البيانات من الباكند
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch("http://127.0.0.1:8000/api/university/requests", {
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
            "Accept": "application/json",
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("بيانات طلبات الجامعة:", data);
        
        // ← تنسيق البيانات للفرونت مع معالجة القيم المفقودة
        const formattedRequests = data.map(item => ({
          id: item.application_id,
          studentName: item.studentName || "غير محدد",
          studentNumber: item.university_id_number || "غير محدد",
          major: item.major || "غير محدد",
          faculty: item.faculty || "غير محدد", 
          companyName: item.companyName || item.field_of_work || "غير محدد",
          opportunityTitle: item.opportunityTitle || "غير محدد",
          status: item.university_status || "قيد المراجعة",
          appliedAt: item.applied_at,
          trainingLetter: !!item.certificate_path, // شهادة التدريب من evaluations
          report: !!item.student_report, // التقرير من training_reports
          studentReportPath: item.student_report,
          companyLetterPath: item.company_letter,
          certificatePath: item.certificate_path, // إضافة مسار الشهادة
          applicationStatus: item.application_status
        }));

        console.log("البيانات المنسقة:", formattedRequests);
        setRequests(formattedRequests);
        setFilteredRequests(formattedRequests);
        
        if (formattedRequests.length === 0) {
          showMessage("لا توجد طلبات تدريب مع تقارير أو خطابات حالياً", 'info');
        }
        
      } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
        setError(error.message);
        showMessage(`خطأ في جلب البيانات: ${error.message}`, 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  // ← تحديث دالة التصفية مع معالجة أفضل للأخطاء
  const filterRequests = React.useCallback(() => {
    let filtered = requests;

    // ← تصفية حسب البحث (اسم الطالب أو رقم الطالب) مع معالجة القيم الفارغة
    if (searchQuery.trim()) {
      filtered = filtered.filter((request) => {
        const studentName = request.studentName || ""; // ← تأكد من وجود قيمة
        const studentNumber = request.studentNumber || ""; // ← تأكد من وجود قيمة
        
        return (
          studentName
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          studentNumber
            .toString() // ← تحويل للنص في حالة كان رقم
            .includes(searchQuery)
        );
      });
    }

    // تصفية حسب الكلية
    if (facultyFilter !== "") {
      filtered = filtered.filter((request) => 
        request.faculty && request.faculty === facultyFilter
      );
    }

    // تصفية حسب التخصص
    if (majorFilter !== "") {
      filtered = filtered.filter((request) => 
        request.major && request.major === majorFilter
      );
    }

    setFilteredRequests(filtered);
    setCurrentPage(1);
  }, [requests, searchQuery, majorFilter, facultyFilter]);

  useEffect(() => {
    filterRequests();
  }, [filterRequests]);

  // ← دالة تغيير الكلية - تصفّر التخصص
  const handleFacultyChange = (e) => {
    setFacultyFilter(e.target.value);
    setMajorFilter(""); // ← صفّر التخصص عند تغيير الكلية
    setCurrentPage(1);
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "مقبولة":
      case "مقبول":
      case "Accepted":
        return "#4CAF50";
      case "مرفوضة":
      case "مرفوض":
      case "Rejected":
        return "#F44336";
      case "قيد المراجعة":
      case "Pending":
        return "#FF9800";
      default:
        return "#757575";
    }
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  const showMessage = (message, severity = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const downloadTrainingLetter = async (request) => {
    if (!request.trainingLetter) {
      showMessage("خطاب التدريب غير متوفر", 'warning');
      return;
    }

    try {
      console.log("تحميل خطاب للطلب ID:", request.id);
      
      const response = await fetch(`http://127.0.0.1:8000/api/university/download/letter/${request.id}`, {
        method: 'GET',
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        }
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      if (response.ok) {
        // التحقق من نوع المحتوى
        const contentType = response.headers.get('content-type');
        console.log("Content type:", contentType);

        const blob = await response.blob();
        console.log("Blob size:", blob.size);
        
        if (blob.size === 0) {
          showMessage("الملف فارغ أو تالف", 'error');
          return;
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `خطاب_تدريب_${request.studentName}.pdf`;
        
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showMessage("تم تحميل خطاب التدريب بنجاح", 'success');
        console.log("تم تحميل خطاب التدريب بنجاح");
        
      } else {
        // محاولة قراءة رسالة الخطأ
        const contentType = response.headers.get('content-type');
        let errorMessage = 'فشل في تحميل خطاب التدريب';
        
        if (contentType && contentType.includes('application/json')) {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
          console.error("خطأ JSON:", errorData);
        } else {
          const errorText = await response.text();
          errorMessage = errorText || errorMessage;
          console.error("خطأ نصي:", errorText);
        }
        
        showMessage(`${errorMessage} (${response.status})`, 'error');
      }
    } catch (error) {
      console.error("خطأ في الشبكة:", error);
      showMessage(`حدث خطأ في الاتصال: ${error.message}`, 'error');
    }
  };

  const downloadReport = async (request) => {
    if (!request.report) {
      showMessage("تقرير الطالب غير متوفر", 'warning');
      return;
    }

    try {
      console.log("تحميل تقرير للطلب ID:", request.id);
      
      const response = await fetch(`http://127.0.0.1:8000/api/university/download/report/${request.id}`, {
        method: 'GET',
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        }
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      if (response.ok) {
        // التحقق من نوع المحتوى
        const contentType = response.headers.get('content-type');
        console.log("Content type:", contentType);

        const blob = await response.blob();
        console.log("Blob size:", blob.size);
        
        if (blob.size === 0) {
          showMessage("الملف فارغ أو تالف", 'error');
          return;
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `تقرير_${request.studentName}.pdf`;
        
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showMessage("تم تحميل التقرير بنجاح", 'success');
        console.log("تم تحميل التقرير بنجاح");
        
      } else {
        // محاولة قراءة رسالة الخطأ
        const contentType = response.headers.get('content-type');
        let errorMessage = 'فشل في تحميل التقرير';
        
        if (contentType && contentType.includes('application/json')) {
          const errorData = await response.json();
          errorMessage = errorData.error || errorData.message || errorMessage;
          console.error("خطأ JSON:", errorData);
        } else {
          const errorText = await response.text();
          errorMessage = errorText || errorMessage;
          console.error("خطأ نصي:", errorText);
        }
        
        showMessage(`${errorMessage} (${response.status})`, 'error');
      }
    } catch (error) {
      console.error("خطأ في الشبكة:", error);
      showMessage(`حدث خطأ في الاتصال: ${error.message}`, 'error');
    }
  };

  const handleEditRequest = (request) => {
    setSelectedRequest({...request});
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedRequest || !selectedRequest.status) {
      showMessage("يرجى اختيار حالة صحيحة", 'warning');
      return;
    }

    try {
      console.log("تحديث حالة الطلب:", selectedRequest.id, "إلى:", selectedRequest.status);
      
      const response = await fetch(`http://127.0.0.1:8000/api/university/requests/${selectedRequest.id}/status`, {
        method: 'PUT',
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          university_status: selectedRequest.status
        })
      });

      const responseData = await response.json();
      console.log("Response Data:", responseData);

      if (response.ok && responseData.success) {
        const updatedRequests = requests.map(request => 
          request.id === selectedRequest.id 
            ? { ...request, status: selectedRequest.status }
            : request
        );
        
        setRequests(updatedRequests);
        filterRequests();
        
        setEditDialogOpen(false);
        setSelectedRequest(null);
        
        showMessage(`تم تحديث الحالة بنجاح إلى: ${selectedRequest.status}`, 'success');
        
      } else {
        console.error("خطأ في التحديث:", responseData);
        showMessage(`فشل في تحديث الحالة: ${responseData.error || responseData.debug || "خطأ غير معروف"}`, 'error');
      }
    } catch (error) {
      console.error("خطأ في الشبكة:", error);
      showMessage(`حدث خطأ في الاتصال: ${error.message}`, 'error');
    }
  };

  const handleStatusChange = (event) => {
    setSelectedRequest({
      ...selectedRequest,
      status: event.target.value
    });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setCurrentPage(1);
    setSearchQuery(value);
    
    // لوقينغ للتشخيص
    console.log("البحث عن:", value);
    console.log("عدد الطلبات المتاحة:", requests.length);
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRequests = filteredRequests.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '50vh',
          flexDirection: 'column',
          gap: 2
        }}
      >
        <CircularProgress sx={{ color: "#1C8379" }} />
        <Typography variant="h6" sx={{ fontFamily: "Cairo", color: "#1C8379" }}>
          جاري تحميل الطلبات...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '50vh',
          flexDirection: 'column',
          gap: 2
        }}
      >
        <Typography variant="h6" color="error" sx={{ fontFamily: "Cairo", mb: 2 }}>
          خطأ في تحميل البيانات: {error}
        </Typography>
        <Button
          variant="contained"
          onClick={() => window.location.reload()}
          sx={{ fontFamily: "Cairo", bgcolor: "#1C8379" }}
        >
          إعادة المحاولة
        </Button>
      </Box>
    );
  }

  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#E9F8F6",
        minHeight: "100vh",
        py: 4,
        px: 2,
        fontFamily: "Cairo, system-ui, sans-serif",
      }}
    >
      {/* العنوان الأصلي */}
      <Typography variant="h4" sx={{ fontFamily: "Cairo", fontWeight: 900, color: "#1C8379", mb: 4, textAlign: "center" }}>
        الطلبات
      </Typography>

      {/* ← Filters محدّثة بنظام الكلية والتخصص المترابط */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {/* البحث */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            placeholder="ابحث عن اسم الطالب أو الرقم الجامعي..."
            value={searchQuery}
            onChange={handleSearchChange} // ← استخدام الدالة المعرّفة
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
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1C8379",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1C8379",
                  boxShadow: "0 0 0 2px rgba(28, 131, 121, 0.2)",
                },
              }
            }}
          />
        </Grid>

        {/* ← فلتر الكلية */}
        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            label="تصفية حسب الكلية"
            value={facultyFilter}
            onChange={handleFacultyChange}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                fontFamily: "Cairo",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1C8379",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1C8379",
                  boxShadow: "0 0 0 2px rgba(28, 131, 121, 0.2)",
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#1C8379",
              },
            }}
          >
            <MenuItem value="">جميع الكليات</MenuItem>
            {Object.keys(collegeMajors).map(faculty => (
              <MenuItem key={faculty} value={faculty} sx={{ fontFamily: "Cairo" }}>
                {faculty}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* ← فلتر التخصص - يعتمد على الكلية المختارة */}
        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            label="تصفية حسب التخصص"
            value={majorFilter}
            onChange={(e) => { setCurrentPage(1); setMajorFilter(e.target.value); }}
            disabled={!facultyFilter} // ← معطّل إذا ما اختار كلية
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                fontFamily: "Cairo",
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1C8379",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1C8379",
                  boxShadow: "0 0 0 2px rgba(28, 131, 121, 0.2)",
                },
              },
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#1C8379",
              },
            }}
          >
            <MenuItem value="">
              {facultyFilter ? "جميع التخصصات" : "اختر الكلية أولاً"}
            </MenuItem>
            {facultyFilter && collegeMajors[facultyFilter]?.map(major => (
              <MenuItem key={major} value={major} sx={{ fontFamily: "Cairo" }}>
                {major}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      {/* ← عرض معلومات التصفية */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" sx={{ fontFamily: "Cairo", color: "#666" }}>
          عرض {currentRequests.length} من أصل {filteredRequests.length} طلب
          {(searchQuery || majorFilter || facultyFilter) && (
            <span style={{ fontWeight: 600, color: "#1C8379" }}>
              {" "}(مفلتر من {requests.length} طلب إجمالي)
            </span>
          )}
        </Typography>
      </Box>

      {/* قائمة الطلبات */}
      <Box sx={{ mb: 4 }}>
        {currentRequests.length === 0 ? (
          <Card
            sx={{
              borderRadius: 4,
              boxShadow: "0 4px 24px #1C837933",
              textAlign: "center",
              py: 6,
            }}
          >
            <Typography
              variant="h6"
              color="#666"
              sx={{ fontFamily: "Cairo" }}
            >
              {filteredRequests.length === 0 && requests.length > 0 
                ? "لا توجد طلبات تطابق معايير البحث"
                : "لا توجد طلبات حالياً"
              }
            </Typography>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {currentRequests.map((request) => (
              <Grid item xs={12} key={request.id}>
                <Card
                  sx={{
                    borderRadius: 4,
                    boxShadow: "0 4px 24px #1C837933",
                    p: 3,
                    bgcolor: "#fff",
                    border: "1px solid #E0E0E0",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "translateY(-2px)" },
                  }}
                >
                  <Grid container spacing={3} alignItems="center">
                    <Grid item xs={12} md={4}>
                      <Box>
                        <Typography
                          variant="h6"
                          fontWeight={700}
                          color="#1C8379"
                          sx={{ fontFamily: "Cairo", mb: 1 }}
                        >
                          {request.studentName}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontFamily: "Cairo", mb: 0.5 }}
                        >
                          <strong>الرقم الجامعي:</strong> {request.studentNumber}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontFamily: "Cairo", mb: 0.5 }}
                        >
                          <strong>الكلية:</strong> {request.faculty}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontFamily: "Cairo", mb: 0.5 }}
                        >
                          <strong>التخصص:</strong> {request.major}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontFamily: "Cairo" }}
                        >
                          <strong>الشركة:</strong> {request.companyName}
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <Box>
                        <Typography
                          variant="body1"
                          fontWeight={600}
                          color="#333"
                          sx={{ fontFamily: "Cairo", mb: 1 }}
                        >
                          {request.opportunityTitle}
                        </Typography>
                        <Chip
                          label={request.status}
                          sx={{
                            backgroundColor: getStatusColor(request.status),
                            color: "#fff",
                            fontFamily: "Cairo",
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <Box sx={{ display: "flex", gap: 1, mb: 1, justifyContent: "center" }}>
                          <Button
                            size="small"
                            startIcon={<DownloadIcon />}
                            onClick={() => downloadTrainingLetter(request)}
                            disabled={!request.trainingLetter}
                            sx={{
                              bgcolor: request.trainingLetter ? "#1C8379" : "#ccc",
                              color: "#fff",
                              fontFamily: "Cairo",
                              fontWeight: 600,
                              fontSize: "12px",
                              "&:hover": {
                                bgcolor: request.trainingLetter ? "#15645d" : "#ccc",
                              },
                            }}
                          >
                            {request.trainingLetter ? "شهادة التدريب" : "لا توجد شهادة"}
                          </Button>
                          <Button
                            size="small"
                            startIcon={<FileDownloadIcon />}
                            onClick={() => downloadReport(request)}
                            disabled={!request.report}
                            sx={{
                              bgcolor: request.report ? "#1C8379" : "#ccc",
                              color: "#fff",
                              fontFamily: "Cairo",
                              fontWeight: 600,
                              fontSize: "12px",
                              "&:hover": {
                                bgcolor: request.report ? "#15645d" : "#ccc",
                              },
                            }}
                          >
                            {request.report ? "التقرير" : "لا يوجد تقرير"}
                          </Button>
                        </Box>
                        <Button
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleEditRequest(request)}
                          sx={{
                            bgcolor: "#FF9800",
                            color: "#fff",
                            fontFamily: "Cairo",
                            fontWeight: 600,
                            "&:hover": { bgcolor: "#F57C00" },
                          }}
                        >
                          تعديل الحالة
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* التنقل بين الصفحات */}
      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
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
      )}

      {/* Edit Dialog */}
      <Dialog 
        open={editDialogOpen} 
        onClose={() => setEditDialogOpen(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(28, 131, 121, 0.2)"
          }
        }}
      >
        <DialogTitle 
          sx={{ 
            fontFamily: "Cairo", 
            fontWeight: 700, 
            color: "#1C8379",
            textAlign: "center",
            borderBottom: "1px solid #E5F6F3",
            pb: 2
          }}
        >
          تعديل حالة الطلب
        </DialogTitle>
        
        <DialogContent sx={{ py: 3 }}>
          {selectedRequest && (
            <Box>
              {/* معلومات الطلب */}
              <Card sx={{ p: 2, mb: 3, bgcolor: "#F8FAFC", borderRadius: 2 }}>
                <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 1, fontWeight: 600 }}>
                  <strong>الطالب:</strong> {selectedRequest.studentName}
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 1 }}>
                  <strong>الرقم الجامعي:</strong> {selectedRequest.studentNumber}
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 1 }}>
                  <strong>الكلية:</strong> {selectedRequest.faculty}
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 1 }}>
                  <strong>التخصص:</strong> {selectedRequest.major}
                </Typography>
                <Typography variant="body1" sx={{ fontFamily: "Cairo" }}>
                  <strong>الفرصة:</strong> {selectedRequest.opportunityTitle}
                </Typography>
              </Card>
              
              {/* اختيار الحالة */}
              <FormControl fullWidth>
                <InputLabel sx={{ fontFamily: "Cairo", fontWeight: 600 }}>
                  الحالة الجديدة
                </InputLabel>
                <Select
                  value={selectedRequest.status}
                  onChange={handleStatusChange}
                  label="الحالة الجديدة"
                  sx={{ 
                    fontFamily: "Cairo",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#E5F6F3"
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#1C8379"
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#1C8379"
                    }
                  }}
                >
                  <MenuItem value="قيد المراجعة" sx={{ fontFamily: "Cairo" }}>
                     قيد المراجعة
                  </MenuItem>
                  <MenuItem value="مقبولة" sx={{ fontFamily: "Cairo" }}>
                     مقبولة
                  </MenuItem>
                  <MenuItem value="مرفوضة" sx={{ fontFamily: "Cairo" }}>
                     مرفوضة
                  </MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button 
            onClick={() => setEditDialogOpen(false)}
            sx={{ 
              fontFamily: "Cairo", 
              color: "#666",
              fontWeight: 600,
              px: 3
            }}
          >
            إلغاء
          </Button>
          <Button 
            onClick={handleSaveEdit}
            variant="contained"
            disabled={!selectedRequest?.status}
            sx={{ 
              fontFamily: "Cairo", 
              bgcolor: "#1C8379",
              fontWeight: 600,
              px: 4,
              "&:hover": { bgcolor: "#15645d" },
              "&:disabled": { bgcolor: "#ccc" }
            }}
          >
            حفظ التغييرات
          </Button>
        </DialogActions>
      </Dialog>

      {/* ← Snackbar للرسائل المنسّقة */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={4000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        sx={{ mt: 8 }} // مسافة من الأعلى
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          variant="filled"
          sx={{ 
            width: '100%',
            fontFamily: "Cairo",
            fontWeight: 600,
            fontSize: '16px',
            '& .MuiAlert-icon': {
              fontSize: '24px'
            },
            '& .MuiAlert-message': {
              display: 'flex',
              alignItems: 'center'
            }
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}