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
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import EditIcon from "@mui/icons-material/Edit";

export default function UniversityRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [majorFilter, setMajorFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const itemsPerPage = 4;

  useEffect(() => {
    // محاكاة جلب البيانات من API
    const sampleRequests = [
      {
        id: 1,
        studentName: "أحمد محمد الخالدي",
        studentNumber: "120190234",
        major: "هندسة البرمجيات",
        companyName: "شركة التكنولوجيا المتقدمة",
        opportunityTitle: "تدريب في تطوير الويب",
        status: "قيد المراجعة",
        trainingLetter: true,
        report: true,
      },
      {
        id: 2,
        studentName: "سارة عبد الرحمن النجار",
        studentNumber: "120190125",
        major: "تصميم جرافيك",
        companyName: "شركة الإبداع الرقمي",
        opportunityTitle: "تدريب في تصميم واجهات المستخدم",
        status: "قيد المراجعة",
        trainingLetter: true,
        report: false,
      },
      {
        id: 3,
        studentName: "محمد أسامة القدسي",
        studentNumber: "120190089",
        major: "أمن المعلومات",
        companyName: "مؤسسة الحماية الإلكترونية",
        opportunityTitle: "تدريب في الأمن السيبراني",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 4,
        studentName: "فاطمة يوسف أبو شمالة",
        studentNumber: "120190156",
        major: "ذكاء اصطناعي",
        companyName: "شركة الحلول الذكية",
        opportunityTitle: "تدريب في تعلم الآلة",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: true,
      },
      {
        id: 5,
        studentName: "عمر خالد الزعتري",
        studentNumber: "120190067",
        major: "علوم الحاسوب",
        companyName: "مختبر الابتكار التقني",
        opportunityTitle: "تدريب في تطوير التطبيقات",
        status: "قيد المراجعة",
        trainingLetter: true,
        report: true,
      },
      {
        id: 6,
        studentName: "نور الدين سعد المصري",
        studentNumber: "120190203",
        major: "نظم المعلومات",
        companyName: "شركة البيانات الكبيرة",
        opportunityTitle: "تدريب في إدارة قواعد البيانات",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 7,
        studentName: "رنا أحمد العويضي",
        studentNumber: "120190078",
        major: "هندسة البرمجيات",
        companyName: "مركز التطوير الرقمي",
        opportunityTitle: "تدريب في DevOps",
        status: "قيد المراجعة",
        trainingLetter: true,
        report: false,
      },
      {
        id: 8,
        studentName: "يوسف عماد الشريف",
        studentNumber: "120190144",
        major: "تصميم جرافيك",
        companyName: "استوديو الإبداع الفني",
        opportunityTitle: "تدريب في التصميم الرقمي",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 9,
        studentName: "ليلى فادي الحلواني",
        studentNumber: "120190189",
        major: "أمن المعلومات",
        companyName: "مركز البيانات والإحصاء",
        opportunityTitle: "تدريب في تحليل البيانات الأمنية",
        status: "قيد المراجعة",
        trainingLetter: true,
        report: true,
      },
      {
        id: 10,
        studentName: "خالد محمود النجار",
        studentNumber: "120190112",
        major: "ذكاء اصطناعي",
        companyName: "استوديو الألعاب الرقمية",
        opportunityTitle: "تدريب في تطوير الألعاب الذكية",
        status: "قيد المراجعة",
        trainingLetter: true,
        report: false,
      },
      {
        id: 11,
        studentName: "لينا فادي الشوا",
        studentNumber: "120190098",
        major: "علوم الحاسوب",
        companyName: "شركة الاتصالات المتطورة",
        opportunityTitle: "تدريب في الشبكات والاتصالات",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: true,
      },
      {
        id: 12,
        studentName: "حسام عزت المقادمة",
        studentNumber: "120190167",
        major: "نظم المعلومات",
        companyName: "وكالة المحتوى الرقمي",
        opportunityTitle: "تدريب في إدارة المحتوى",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
    ];
    
    setRequests(sampleRequests);
    setFilteredRequests(sampleRequests);
  }, []);

  const filterRequests = React.useCallback(() => {
    let filtered = requests;

    // تصفية حسب البحث (اسم الطالب أو رقم الطالب)
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (request) =>
          request.studentName
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          request.studentNumber.includes(searchQuery)
      );
    }

    // تصفية حسب التخصص
    if (majorFilter !== "") {
      filtered = filtered.filter((request) => request.major === majorFilter);
    }

    setFilteredRequests(filtered);
    setCurrentPage(1);
  }, [requests, searchQuery, majorFilter]);

  useEffect(() => {
    filterRequests();
  }, [filterRequests]);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "مقبولة":
        return "#4CAF50";
      case "مرفوضة":
        return "#F44336";
      case "قيد المراجعة":
        return "#FF9800";
      default:
        return "#757575";
    }
  };

  const downloadTrainingLetter = (requestId) => {
    // محاكاة تحميل خطاب التدريب
    console.log(`تحميل خطاب التدريب للطلب ${requestId}`);
    // يمكن إضافة API call هنا لتحميل الملف
  };

  const downloadReport = (requestId) => {
    // محاكاة تحميل التقرير كـ PDF
    console.log(`تحميل تقرير التدريب للطلب ${requestId}`);
    // يمكن إضافة API call هنا لتحميل ملف PDF
  };

  const handleEditRequest = (request) => {
    setSelectedRequest({...request});
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    // تحديث الطلب في القائمة
    const updatedRequests = requests.map(request => 
      request.id === selectedRequest.id ? selectedRequest : request
    );
    setRequests(updatedRequests);
    setEditDialogOpen(false);
    setSelectedRequest(null);
  };

  const handleStatusChange = (event) => {
    setSelectedRequest({
      ...selectedRequest,
      status: event.target.value
    });
  };

  // الحصول على قائمة التخصصات الفريدة
  const majors = [
    // كلية الطب
    "الطب البشري",
    // كلية الهندسة
    "الهندسة المدنية",
    "الهندسة المعمارية",
    "الهندسة الصناعية", 
    "الهندسة الكهربائية",
    "الهندسة الميكانيكية",
    "الهندسة الحاسوبية",
    "الذكاء الاصطناعي",
    "هندسة النظم الذكية",
    // كلية تكنولوجيا المعلومات
    "علم الحاسوب",
    "تطوير البرمجيات", 
    "تكنولوجيا المعلومات",
    "حوسبة الويب",
    "الوسائط المتعددة",
    "الحوسبة المتنقلة",
    // كلية العلوم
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
    // كلية العلوم الصحية
    "العلوم الطبية المخبرية",
    "البصريات",
    "العلاج الطبيعي",
    "تقنيات التصوير الطبي",
    "التغذية السريرية",
    // كلية التمريض
    "التمريض",
    "القبالة",
    // كلية الاقتصاد والعلوم الإدارية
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
    // كلية الشريعة والقانون
    "الشريعة الإسلامية",
    "الشريعة الاسلامية فرعي فتوى وتحكيم",
    "اصول الدين (عام)",
    "الشريعة والقانون",
    "الدعوة والاعلام",
    // كلية الآداب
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
    // كلية التربية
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
    // التخصصات المستخدمة في البيانات النموذجية
    "هندسة البرمجيات",
    "تصميم جرافيك",
    "أمن المعلومات",
    "ذكاء اصطناعي",
    "علوم الحاسوب",
    "نظم المعلومات"
  ];

  // حساب البيانات المعروضة في الصفحة الحالية
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRequests = filteredRequests.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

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
      {/* العنوان الرئيسي */}
      <Typography variant="h4" sx={{ fontFamily: "Cairo", fontWeight: 900, color: "#1C8379", mb: 4, textAlign: "center" }}>
        طلبات الطلاب
      </Typography>

      {/* Filters */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ابحث عن اسم الطالب أو الرقم الجامعي..."
            value={searchQuery}
            onChange={(e) => { setCurrentPage(1); setSearchQuery(e.target.value); }}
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
        <Grid item xs={12} md={4}>
          <TextField
            select
            fullWidth
            label="تصفية حسب التخصص"
            value={majorFilter}
            onChange={(e) => { setCurrentPage(1); setMajorFilter(e.target.value); }}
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
            <MenuItem value="">الكل</MenuItem>
            {majors.map(major => (
              <MenuItem key={major} value={major}>{major}</MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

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
              لا توجد طلبات متاحة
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
                    {/* معلومات الطالب */}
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

                    {/* عنوان الفرصة والحالة */}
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

                    {/* الأزرار */}
                    <Grid item xs={12} md={4}>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <Box sx={{ display: "flex", gap: 1, mb: 1, justifyContent: "center" }}>
                          <Button
                            size="small"
                            startIcon={<DownloadIcon />}
                            onClick={() => downloadTrainingLetter(request.id)}
                            sx={{
                              bgcolor: "#1C8379",
                              color: "#fff",
                              fontFamily: "Cairo",
                              fontWeight: 600,
                              "&:hover": {
                                bgcolor: "#15645d",
                              },
                            }}
                          >
                            خطاب التدريب
                          </Button>
                          <Button
                            size="small"
                            startIcon={<FileDownloadIcon />}
                            onClick={() => downloadReport(request.id)}
                            sx={{
                              bgcolor: "#1C8379",
                              color: "#fff",
                              fontFamily: "Cairo",
                              fontWeight: 600,
                              "&:hover": {
                                bgcolor: "#15645d",
                              },
                            }}
                          >
                            التقرير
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
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontFamily: "Cairo", fontWeight: 700, color: "#1C8379" }}>
          تعديل حالة الطلب
        </DialogTitle>
        <DialogContent>
          {selectedRequest && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 1 }}>
                <strong>الطالب:</strong> {selectedRequest.studentName}
              </Typography>
              <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 1 }}>
                <strong>الرقم الجامعي:</strong> {selectedRequest.studentNumber}
              </Typography>
              <Typography variant="body1" sx={{ fontFamily: "Cairo", mb: 3 }}>
                <strong>الفرصة:</strong> {selectedRequest.opportunityTitle}
              </Typography>
              
              <FormControl fullWidth>
                <InputLabel sx={{ fontFamily: "Cairo" }}>الحالة</InputLabel>
                <Select
                  value={selectedRequest.status}
                  onChange={handleStatusChange}
                  label="الحالة"
                  sx={{ fontFamily: "Cairo" }}
                >
                  <MenuItem value="قيد المراجعة">قيد المراجعة</MenuItem>
                  <MenuItem value="مقبولة">مقبولة</MenuItem>
                  <MenuItem value="مرفوضة">مرفوضة</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setEditDialogOpen(false)}
            sx={{ fontFamily: "Cairo", color: "#666" }}
          >
            إلغاء
          </Button>
          <Button 
            onClick={handleSaveEdit}
            variant="contained"
            sx={{ 
              fontFamily: "Cairo", 
              bgcolor: "#1C8379",
              "&:hover": { bgcolor: "#15645d" }
            }}
          >
            حفظ
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}