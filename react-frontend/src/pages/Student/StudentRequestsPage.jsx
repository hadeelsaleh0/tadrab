import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  InputAdornment,
  MenuItem,
  Pagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

export default function StudentRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    // محاكاة جلب البيانات من API
    const sampleRequests = [
      {
        id: 1,
        opportunityTitle: "تدريب في تطوير الويب",
        companyName: "شركة التكنولوجيا المتقدمة",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 2,
        opportunityTitle: "تدريب في تصميم واجهات المستخدم",
        companyName: "شركة الإبداع الرقمي",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 3,
        opportunityTitle: "تدريب في الأمن السيبراني",
        companyName: "مؤسسة الحماية الإلكترونية",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 4,
        opportunityTitle: "تدريب في تطوير التطبيقات المحمولة",
        companyName: "شركة الحلول الذكية",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 5,
        opportunityTitle: "تدريب في إدارة قواعد البيانات",
        companyName: "مركز المعلومات التقني",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 6,
        opportunityTitle: "تدريب في التسويق الرقمي",
        companyName: "وكالة التسويق الإبداعي",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 7,
        opportunityTitle: "تدريب في الذكاء الاصطناعي",
        companyName: "معهد الذكاء الاصطناعي",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 8,
        opportunityTitle: "تدريب في إدارة المشاريع",
        companyName: "شركة الاستشارات الإدارية",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 9,
        opportunityTitle: "تدريب في تحليل البيانات",
        companyName: "مركز البيانات والإحصاء",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 10,
        opportunityTitle: "تدريب في تطوير الألعاب",
        companyName: "استوديو الألعاب الرقمية",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 11,
        opportunityTitle: "تدريب في الشبكات والاتصالات",
        companyName: "شركة الاتصالات المتطورة",
        status: "قيد المراجعة",
        trainingLetter: false,
        report: false,
      },
      {
        id: 12,
        opportunityTitle: "تدريب في إدارة المحتوى",
        companyName: "وكالة المحتوى الرقمي",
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

    // تصفية حسب البحث
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (request) =>
          request.opportunityTitle
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          request.companyName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // تصفية حسب الحالة
    if (statusFilter !== "") {
      filtered = filtered.filter((request) => request.status === statusFilter);
    }

    setFilteredRequests(filtered);
    setCurrentPage(1);
  }, [requests, searchQuery, statusFilter]);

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
      <Typography
        variant="h4"
        fontWeight={900}
        color="#1C8379"
        sx={{ mb: 4, textAlign: "center" }}
      >
        طلباتي
      </Typography>

      {/* Filters */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ابحث عن شركة أو عنوان الفرصة..."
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
              }
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            select
            fullWidth
            label="تصفية حسب الحالة"
            value={statusFilter}
            onChange={(e) => { setCurrentPage(1); setStatusFilter(e.target.value); }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                fontFamily: "Cairo",
              }
            }}
          >
            <MenuItem value="">الكل</MenuItem>
            <MenuItem value="قيد المراجعة">قيد المراجعة</MenuItem>
            <MenuItem value="مقبولة">مقبولة</MenuItem>
            <MenuItem value="مرفوضة">مرفوضة</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      {/* عداد النتائج */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="body1"
          color="#666"
          sx={{ fontFamily: "Cairo", fontWeight: 600 }}
        >
          عدد الطلبات: {filteredRequests.length}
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
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 32px #1C837944",
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Grid container spacing={3} alignItems="center">
                      {/* عنوان الفرصة */}
                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="h6"
                          fontWeight={700}
                          color="#1C8379"
                          sx={{ mb: 1 }}
                        >
                          {request.opportunityTitle}
                        </Typography>
                      </Grid>

                      {/* اسم الشركة */}
                      <Grid item xs={12} md={2}>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          الشركة:
                        </Typography>
                        <Typography
                          variant="body1"
                          color="#333"
                          sx={{ fontWeight: 600 }}
                        >
                          {request.companyName}
                        </Typography>
                      </Grid>

                      {/* الحالة */}
                      <Grid item xs={12} md={2}>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          الحالة:
                        </Typography>
                        <Chip
                          label={request.status}
                          sx={{
                            bgcolor: getStatusColor(request.status),
                            color: "#fff",
                            fontFamily: "Cairo",
                            fontWeight: 700,
                          }}
                        />
                      </Grid>

                      {/* خطاب التدريب */}
                      <Grid item xs={12} md={2}>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          خطاب التدريب:
                        </Typography>
                        <Button
                          variant="outlined"
                          startIcon={<DownloadIcon />}
                          disabled={!request.trainingLetter}
                          onClick={() => downloadTrainingLetter(request.id)}
                          sx={{
                            fontFamily: "Cairo",
                            fontWeight: 600,
                            borderColor: request.trainingLetter ? "#1C8379" : "#ccc",
                            color: request.trainingLetter ? "#1C8379" : "#ccc",
                            "&:hover": {
                              borderColor: request.trainingLetter ? "#317B74" : "#ccc",
                              bgcolor: request.trainingLetter ? "#E5F6F3" : "transparent",
                            },
                          }}
                        >
                          تحميل
                        </Button>
                      </Grid>

                      {/* التقرير */}
                      <Grid item xs={12} md={3}>
                        <Typography
                          variant="body2"
                          color="#666"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          التقرير:
                        </Typography>
                        <Button
                          variant="outlined"
                          startIcon={<FileDownloadIcon />}
                          disabled={!request.report}
                          onClick={() => downloadReport(request.id)}
                          sx={{
                            fontFamily: "Cairo",
                            fontWeight: 600,
                            borderColor: request.report ? "#1C8379" : "#ccc",
                            color: request.report ? "#1C8379" : "#ccc",
                            "&:hover": {
                              borderColor: request.report ? "#317B74" : "#ccc",
                              bgcolor: request.report ? "#E5F6F3" : "transparent",
                            },
                          }}
                        >
                          تحميل PDF
                        </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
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
    </Box>
  );
}