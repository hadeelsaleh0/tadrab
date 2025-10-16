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
  Avatar,
  Alert,
  CircularProgress,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Tooltip
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";
import CancelIcon from "@mui/icons-material/Cancel";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import EditIcon from "@mui/icons-material/Edit";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

export default function StudentRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    severity: 'info'
  });

  // حالات رفع التقرير
  const [uploadDialog, setUploadDialog] = useState({
    open: false,
    opportunityId: null,
    opportunityTitle: '',
    hasExistingReport: false // لتحديد إذا كان هناك تقرير موجود
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const itemsPerPage = 4;

  const translateStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "pending": return "قيد المراجعة";
      case "accepted": return "مقبولة";
      case "rejected": return "مرفوضة";
      default: return status || "غير محدد";
    }
  };

  const getStatusColor = (status) => {
    switch (translateStatus(status)) {
      case "مقبولة": return "#4CAF50";
      case "مرفوضة": return "#F44336";
      case "قيد المراجعة": return "#FF9800";
      default: return "#757575";
    }
  };

  const getStatusIcon = (status) => {
    switch (translateStatus(status)) {
      case "مقبولة": return <CheckCircleIcon sx={{ fontSize: 16 }} />;
      case "مرفوضة": return <CancelIcon sx={{ fontSize: 16 }} />;
      case "قيد المراجعة": return <PendingIcon sx={{ fontSize: 16 }} />;
      default: return null;
    }
  };

  const showNotification = (message, severity = 'info') => {
    setNotification({
      open: true,
      message,
      severity
    });
  };

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");
      
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("لم يتم العثور على رمز المصادقة. يرجى تسجيل الدخول مرة أخرى.");
      }

      console.log('🔄 Fetching student applications...');

      const response = await fetch(
        `http://127.0.0.1:8000/api/student/applications`,
        {
          method: 'GET',
          headers: { 
            'Authorization': `Bearer ${token}`, 
            'Accept': "application/json",
            'Content-Type': 'application/json'
          },
        }
      );

      console.log('📡 Response status:', response.status);

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("انتهت صلاحية جلسة الدخول. يرجى تسجيل الدخول مرة أخرى.");
        }
        throw new Error(`خطأ في الخادم: ${response.status}`);
      }

      const data = await response.json();
      console.log('📋 Applications data:', data);

      if (Array.isArray(data)) {
        const formattedData = data.map((app) => ({
          id: app.id || app.opportunity_id,
          opportunityId: app.opportunity_id,
          opportunityTitle: app.opportunity?.title || "غير محدد",
          opportunityDescription: app.opportunity?.description || "",
          companyName: app.opportunity?.company?.user?.name || "غير محدد",
          companyImage: app.opportunity?.company?.image_url || null,
          fieldOfWork: app.opportunity?.company?.field_of_work || "غير محدد",
          trainingType: app.opportunity?.training_type || "غير محدد",
          startDate: app.opportunity?.start_date || null,
          endDate: app.opportunity?.end_date || null,
          status: app.status || "pending",
          appliedAt: app.applied_at || app.created_at,
          
          // استخدام بيانات خطاب التدريب الحقيقية من evaluation
          trainingLetter: app.training_letter?.has_letter || false,
          trainingLetterUrl: app.training_letter?.file_url || null,
          trainingLetterFileName: app.training_letter?.file_name || null,
          
          // معلومات التقرير
          report: {
            hasReport: app.report?.has_report || false,
            fileName: app.report?.student_report || null,
            fileUrl: app.report?.report_url || null,
            uploadedAt: app.report?.uploaded_at || null,
            lastUpdated: app.report?.last_updated || null
          }
        }));

        setRequests(formattedData);
        setFilteredRequests(formattedData);
        
        if (formattedData.length === 0) {
          showNotification("لا توجد طلبات تدريب مقدمة بعد", 'info');
        } else {
          console.log('✅ Applications loaded successfully:', formattedData.length);
        }
      } else {
        console.error('❌ Invalid data format:', data);
        throw new Error("تنسيق البيانات غير صحيح");
      }

    } catch (error) {
      console.error("❌ خطأ في جلب الطلبات:", error);
      setError(error.message || "حدث خطأ أثناء تحميل الطلبات");
      showNotification(error.message || "حدث خطأ أثناء تحميل الطلبات", 'error');
    } finally {
      setLoading(false);
    }
  };

  // دالة رفع أو تعديل التقرير
  const handleUploadReport = async () => {
    if (!selectedFile) {
      showNotification('يرجى اختيار ملف أولاً', 'warning');
      return;
    }

    try {
      setUploading(true);
      
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append('report_file', selectedFile);
      formData.append('opportunity_id', uploadDialog.opportunityId);

      console.log('🔄 Uploading report...', {
        file: selectedFile.name,
        opportunity_id: uploadDialog.opportunityId,
        hasExisting: uploadDialog.hasExistingReport
      });

      const response = await fetch('http://127.0.0.1:8000/api/student/upload-report', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: formData
      });

      const data = await response.json();
      console.log('📤 Upload response:', data);

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء رفع التقرير');
      }

      // تحديث البيانات المحلية
      setRequests(prev => prev.map(req => 
        req.opportunityId === uploadDialog.opportunityId 
          ? {
              ...req,
              report: {
                hasReport: true,
                fileName: data.file_name,
                fileUrl: data.file_url,
                uploadedAt: data.uploaded_at,
                lastUpdated: data.last_updated
              }
            }
          : req
      ));

      // تحديث الفلترة أيضاً
      setFilteredRequests(prev => prev.map(req => 
        req.opportunityId === uploadDialog.opportunityId 
          ? {
              ...req,
              report: {
                hasReport: true,
                fileName: data.file_name,
                fileUrl: data.file_url,
                uploadedAt: data.uploaded_at,
                lastUpdated: data.last_updated
              }
            }
          : req
      ));

      // إغلاق مربع الحوار وإعادة تعيين الحالة
      setUploadDialog({ open: false, opportunityId: null, opportunityTitle: '', hasExistingReport: false });
      setSelectedFile(null);

      showNotification(
        uploadDialog.hasExistingReport 
          ? 'تم تحديث التقرير بنجاح! 🎉' 
          : 'تم رفع التقرير بنجاح! 🎉', 
        'success'
      );

    } catch (error) {
      console.error('❌ Error uploading report:', error);
      showNotification(error.message || 'حدث خطأ أثناء رفع التقرير', 'error');
    } finally {
      setUploading(false);
    }
  };

  // دالة تحميل التقرير
  const handleDownloadReport = async (opportunityId) => {
    try {
      const token = localStorage.getItem("token");
      
      console.log('🔄 Downloading report for opportunity:', opportunityId);

      const response = await fetch(`http://127.0.0.1:8000/api/student/download-report/${opportunityId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('حدث خطأ أثناء تحميل التقرير');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `training_report_${opportunityId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      showNotification('تم تحميل التقرير بنجاح', 'success');

    } catch (error) {
      console.error('❌ Error downloading report:', error);
      showNotification(error.message || 'حدث خطأ أثناء تحميل التقرير', 'error');
    }
  };

  // دالة تحميل خطاب التدريب
  const handleDownloadTrainingLetter = async (opportunityId) => {
    try {
      const token = localStorage.getItem("token");
      
      console.log('🔄 Downloading training letter for opportunity:', opportunityId);

      const response = await fetch(`http://127.0.0.1:8000/api/student/download-training-letter/${opportunityId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'حدث خطأ أثناء تحميل خطاب التدريب');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `training_letter_${opportunityId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      showNotification('تم تحميل خطاب التدريب بنجاح', 'success');

    } catch (error) {
      console.error('❌ Error downloading training letter:', error);
      showNotification(error.message || 'حدث خطأ أثناء تحميل خطاب التدريب', 'error');
    }
  };

  // دالة فتح مربع حوار الرفع/التعديل
  const handleOpenUploadDialog = (request) => {
    setUploadDialog({ 
      open: true, 
      opportunityId: request.opportunityId,
      opportunityTitle: request.opportunityTitle,
      hasExistingReport: request.report.hasReport
    });
    setSelectedFile(null);
  };

  useEffect(() => {
    fetchRequests();
  }, []);
    const processedRequests = React.useMemo(() => {
    const acceptedRequest = requests.find(r => r.status.toLowerCase() === "accepted");
    return requests.map(r => {
      if (acceptedRequest && r.id !== acceptedRequest.id) {
        return { ...r, status: "rejected" };
      }
      return r;
    });
  }, [requests]);


    useEffect(() => {
  let filtered = processedRequests;
  
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (r) => r.opportunityTitle.toLowerCase().includes(query)
        || r.companyName.toLowerCase().includes(query)
    );
  }
  
  if (statusFilter !== "") {
    filtered = filtered.filter((r) => translateStatus(r.status) === statusFilter);
  }
  
  setFilteredRequests(filtered);
  setCurrentPage(1);
}, [searchQuery, statusFilter, processedRequests]);

  const formatDate = (dateString) => {
    if (!dateString) return "غير محدد";
    try {
      return new Date(dateString).toLocaleDateString('ar-EG');
    } catch (e) {
      return "غير محدد";
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "غير محدد";
    try {
      return new Date(dateString).toLocaleString('ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return "غير محدد";
    }
  };

  const calculateDuration = (startDate, endDate) => {
    if (!startDate || !endDate) return "غير محدد";
    try {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 30) {
        const months = Math.floor(diffDays / 30);
        const remainingDays = diffDays % 30;
        return `${months} شهر${remainingDays > 0 ? ` و ${remainingDays} يوم` : ''}`;
      }
      return `${diffDays} يوم`;
    } catch (e) {
      return "غير محدد";
    }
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
          minHeight: '50vh',
          flexDirection: 'column',
          gap: 2
        }}
      >
        <CircularProgress size={60} sx={{ color: '#1C8379' }} />
        <Typography sx={{ fontFamily: 'Cairo', color: '#1C8379', fontWeight: 600 }}>
          جاري تحميل طلباتك...
        </Typography>
      </Box>
    );
  }

  return (
    <Box 
      dir="rtl" 
      sx={{ 
        bgcolor: "#F8F9FA", 
        minHeight: "100vh", 
        py: 4, 
        px: 2, 
        fontFamily: "Cairo, system-ui, sans-serif" 
      }}
    >
      <Typography 
        variant="h4" 
        fontWeight={900} 
        color="#1C8379" 
        sx={{ mb: 1, textAlign: "center" }}
      >
        طلباتي للتدريب
      </Typography>

      <Typography 
        variant="body1" 
        color="#666" 
        sx={{ mb: 4, textAlign: "center", fontFamily: "Cairo" }}
      >
        تتبع حالة طلبات التدريب المقدمة للشركات
      </Typography>

      {error && (
        <Alert 
          severity="error" 
          sx={{ mb: 3, fontFamily: 'Cairo' }}
          action={
            <Button 
              color="inherit" 
              size="small" 
              onClick={fetchRequests}
              startIcon={<RefreshIcon />}
            >
              إعادة المحاولة
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ابحث عن شركة أو عنوان الفرصة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{ 
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ) 
            }}
            sx={{ 
              "& .MuiOutlinedInput-root": { 
                borderRadius: 3, 
                fontFamily: "Cairo",
                bgcolor: "#fff"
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
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{ 
              "& .MuiOutlinedInput-root": { 
                borderRadius: 3, 
                fontFamily: "Cairo",
                bgcolor: "#fff"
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

      {(searchQuery || statusFilter) && (
        <Box sx={{ 
          mb: 3, 
          p: 2, 
          bgcolor: "#E9F8F6", 
          borderRadius: 2,
          border: "1px solid #1C8379"
        }}>
          <Typography sx={{ 
            color: "#1C8379", 
            fontFamily: "Cairo", 
            fontSize: "14px",
            fontWeight: 600
          }}>
            🔍 البحث النشط: 
            {searchQuery && <strong> "{searchQuery}"</strong>}
            {statusFilter && <strong> • الحالة: {statusFilter}</strong>}
            • عدد النتائج: <strong>{filteredRequests.length}</strong>
            
            <Button 
              size="small" 
              onClick={() => { 
                setSearchQuery(""); 
                setStatusFilter(""); 
              }}
              sx={{ 
                ml: 2, 
                color: "#1C8379", 
                fontSize: "12px",
                fontFamily: "Cairo"
              }}
            >
              إلغاء الفلاتر ✕
            </Button>
          </Typography>
        </Box>
      )}

      <Typography 
        variant="body1" 
        color="#666" 
        sx={{ fontFamily: "Cairo", fontWeight: 600, mb: 3 }}
      >
        إجمالي الطلبات: {requests.length} • المعروضة: {filteredRequests.length}
      </Typography>

      {currentRequests.length === 0 ? (
        <Card sx={{ 
          borderRadius: 4, 
          boxShadow: "0 4px 24px rgba(28, 131, 121, 0.1)", 
          textAlign: "center", 
          py: 6,
          border: "1px solid #E9F8F6"
        }}>
          <Typography variant="h6" color="#666" sx={{ fontFamily: "Cairo", mb: 2 }}>
            {requests.length === 0 
              ? "لم تقم بتقديم أي طلبات تدريب بعد" 
              : "لا توجد طلبات تطابق معايير البحث"}
          </Typography>
          <Typography variant="body2" color="#999" sx={{ fontFamily: "Cairo" }}>
            {requests.length === 0 
              ? "ابدأ بتصفح الفرص المتاحة وقدم على التدريبات التي تناسبك"
              : "جرب تغيير كلمات البحث أو إزالة الفلاتر"}
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {currentRequests.map((request) => (
            <Grid item xs={12} key={request.id}>
              <Card sx={{ 
                borderRadius: 4, 
                boxShadow: "0 4px 24px rgba(28, 131, 121, 0.1)", 
                transition: "all 0.3s ease", 
                border: "1px solid #E9F8F6",
                "&:hover": { 
                  transform: "translateY(-2px)", 
                  boxShadow: "0 8px 32px rgba(28, 131, 121, 0.2)" 
                } 
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Grid container spacing={3} alignItems="center">
                    
                    {/* معلومات الفرصة والشركة */}
                    <Grid item xs={12} md={4}>
                      <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                        <Avatar 
                          src={request.companyImage}
                          sx={{ 
                            width: 50, 
                            height: 50, 
                            bgcolor: "#1C8379",
                            fontSize: '18px',
                            fontWeight: 700
                          }}
                        >
                          {request.companyName?.[0] || 'ش'}
                        </Avatar>
                        
                        <Box sx={{ flex: 1 }}>
                          <Typography 
                            variant="h6" 
                            fontWeight={700} 
                            color="#1C8379" 
                            sx={{ mb: 0.5, fontSize: '16px' }}
                          >
                            {request.opportunityTitle}
                          </Typography>
                          
                          <Typography 
                            variant="body2" 
                            color="#333" 
                            sx={{ fontWeight: 600, mb: 0.5 }}
                          >
                            🏢 {request.companyName}
                          </Typography>
                          
                          <Typography 
                            variant="body2" 
                            color="#666" 
                            sx={{ fontSize: '12px' }}
                          >
                            📋 {request.fieldOfWork} • {request.trainingType}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    {/* تواريخ التدريب */}
                    <Grid item xs={12} md={2}>
                      <Typography 
                        variant="body2" 
                        color="#666" 
                        sx={{ fontWeight: 600, mb: 0.5 }}
                      >
                        📅 فترة التدريب:
                      </Typography>
                      <Typography variant="body2" color="#333" sx={{ fontSize: '12px' }}>
                        من: {formatDate(request.startDate)}
                      </Typography>
                      <Typography variant="body2" color="#333" sx={{ fontSize: '12px' }}>
                        إلى: {formatDate(request.endDate)}
                      </Typography>
                      <Typography variant="body2" color="#1C8379" sx={{ fontSize: '12px', fontWeight: 600 }}>
                        المدة: {calculateDuration(request.startDate, request.endDate)}
                      </Typography>
                    </Grid>

                    {/* حالة الطلب */}
                    <Grid item xs={12} md={2}>
                      <Typography 
                        variant="body2" 
                        color="#666" 
                        sx={{ fontWeight: 600, mb: 1 }}
                      >
                        حالة الطلب:
                      </Typography>
                      <Chip 
                        icon={getStatusIcon(request.status)}
                        label={translateStatus(request.status)} 
                        sx={{ 
                          bgcolor: getStatusColor(request.status), 
                          color: "#fff", 
                          fontFamily: "Cairo", 
                          fontWeight: 700,
                          fontSize: '12px'
                        }} 
                      />
                    </Grid>

                    {/* حالة التقرير وتاريخ التقديم */}
                    <Grid item xs={12} md={2}>
                      <Typography 
                        variant="body2" 
                        color="#666" 
                        sx={{ fontWeight: 600, mb: 0.5 }}
                      >
                        📝 تاريخ التقديم:
                      </Typography>
                      <Typography variant="body2" color="#333" sx={{ fontSize: '12px', mb: 1 }}>
                        {formatDate(request.appliedAt)}
                      </Typography>

                      {/* حالة التقرير - يظهر فقط للطلبات المقبولة */}
                      {translateStatus(request.status) === "مقبولة" && (
                        <Box>
                          <Typography 
                            variant="body2" 
                            color="#666" 
                            sx={{ fontWeight: 600, mb: 0.5 }}
                          >
                            📄 حالة التقرير:
                          </Typography>
                          {request.report.hasReport ? (
                            <Box>
                              <Chip 
                                icon={<InsertDriveFileIcon sx={{ fontSize: 14 }} />}
                                label="تم الرفع" 
                                size="small"
                                sx={{ 
                                  bgcolor: "#4CAF50", 
                                  color: "#fff", 
                                  fontFamily: "Cairo", 
                                  fontWeight: 600,
                                  fontSize: '11px',
                                  mb: 0.5
                                }} 
                              />
                              <Typography variant="caption" sx={{ 
                                display: 'block',
                                color: "#666", 
                                fontSize: '10px',
                                fontFamily: "Cairo"
                              }}>
                                {request.report.lastUpdated && request.report.lastUpdated !== request.report.uploadedAt 
                                  ? `عُدل: ${formatDateTime(request.report.lastUpdated)}`
                                  : `رُفع: ${formatDateTime(request.report.uploadedAt)}`
                                }
                              </Typography>
                            </Box>
                          ) : (
                            <Chip 
                              icon={<PendingIcon sx={{ fontSize: 14 }} />}
                              label="لم يُرفع بعد" 
                              size="small"
                              sx={{ 
                                bgcolor: "#FF9800", 
                                color: "#fff", 
                                fontFamily: "Cairo", 
                                fontWeight: 600,
                                fontSize: '11px'
                              }} 
                            />
                          )}
                        </Box>
                      )}
                    </Grid>

                    {/* أزرار الإجراءات */}
                    <Grid item xs={12} md={2}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        
                        {/* زر رفع/تعديل التقرير - يظهر فقط للطلبات المقبولة */}
                        {translateStatus(request.status) === "مقبولة" && (
                          <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column' }}>
                            
                            {/* زر رفع/تعديل التقرير */}
                            <Button 
                              variant="outlined" 
                              size="small"
                              startIcon={request.report.hasReport ? <EditIcon /> : <UploadFileIcon />} 
                              onClick={() => handleOpenUploadDialog(request)}
                              sx={{ 
                                fontFamily: "Cairo", 
                                fontWeight: 600, 
                                fontSize: '11px',
                                borderColor: request.report.hasReport ? "#FF9800" : "#1C8379", 
                                color: request.report.hasReport ? "#FF9800" : "#1C8379",
                                "&:hover": { 
                                  borderColor: request.report.hasReport ? "#F57C00" : "#15645d", 
                                  bgcolor: request.report.hasReport ? "#FFF3E0" : "#E9F8F6" 
                                } 
                              }}
                            >
                              {request.report.hasReport ? 'تعديل التقرير' : 'رفع التقرير'}
                            </Button>
                            
                            {/* زر تحميل التقرير - يظهر فقط إذا كان موجود */}
                            {request.report.hasReport && (
                              <Button 
                                variant="outlined" 
                                size="small"
                                startIcon={<FileDownloadIcon />} 
                                onClick={() => handleDownloadReport(request.opportunityId)}
                                sx={{ 
                                  fontFamily: "Cairo", 
                                  fontWeight: 600, 
                                  fontSize: '11px',
                                  borderColor: "#4CAF50", 
                                  color: "#4CAF50",
                                  "&:hover": { 
                                    borderColor: "#45a049", 
                                    bgcolor: "#E8F5E8" 
                                  } 
                                }}
                              >
                                تحميل التقرير
                              </Button>
                            )}
                          </Box>
                        )}

                        {/* زر شهادة التدريب */}
                        <Button 
                          variant="outlined" 
                          size="small"
                          startIcon={<FileDownloadIcon />} 
                          disabled={!request.trainingLetter} 
                          onClick={() => handleDownloadTrainingLetter(request.opportunityId)}
                          sx={{ 
                            fontFamily: "Cairo", 
                            fontWeight: 600, 
                            fontSize: '11px',
                            borderColor: request.trainingLetter ? "#1C8379" : "#ccc", 
                            color: request.trainingLetter ? "#1C8379" : "#ccc",
                            "&:hover": { 
                              borderColor: request.trainingLetter ? "#15645d" : "#ccc", 
                              bgcolor: request.trainingLetter ? "#E9F8F6" : "transparent" 
                            } 
                          }}
                        >
                          {request.trainingLetter ? 'تحميل الخطاب' : 'شهادة غير متاحة'}
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination 
            count={totalPages} 
            page={currentPage} 
            onChange={(e, val) => setCurrentPage(val)} 
            color="primary" 
            shape="rounded" 
            sx={{ 
              "& .MuiPaginationItem-root": { 
                color: "#1C8379", 
                fontWeight: 600, 
                fontFamily: "Cairo" 
              }, 
              "& .Mui-selected": { 
                bgcolor: "#1C8379 !important", 
                color: "#fff" 
              } 
            }} 
          />
        </Box>
      )}

      {/* مربع حوار رفع/تعديل التقرير */}
      <Dialog 
        open={uploadDialog.open} 
        onClose={() => !uploading && setUploadDialog({ open: false, opportunityId: null, opportunityTitle: '', hasExistingReport: false })}
        maxWidth="sm" 
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ 
          fontFamily: "Cairo", 
          fontWeight: 700, 
          color: "#1C8379",
          textAlign: "center",
          pb: 1
        }}>
          <CloudUploadIcon sx={{ fontSize: 40, mb: 1, display: 'block', mx: 'auto' }} />
          {uploadDialog.hasExistingReport ? 'تعديل تقرير التدريب' : 'رفع تقرير التدريب'}
        </DialogTitle>
        
        <DialogContent>
          <Typography variant="h6" sx={{ 
            fontFamily: "Cairo", 
            fontWeight: 600,
            color: "#333",
            mb: 2,
            textAlign: "center"
          }}>
            {uploadDialog.opportunityTitle}
          </Typography>

          {/* تنبيه في حالة التعديل */}
          {uploadDialog.hasExistingReport && (
            <Alert severity="info" sx={{ mb: 2, fontFamily: "Cairo" }}>
              <Typography variant="body2" sx={{ fontFamily: "Cairo", fontWeight: 600 }}>
                لديك تقرير مرفوع مسبقاً
              </Typography>
              <Typography variant="caption" sx={{ fontFamily: "Cairo" }}>
                سيتم استبدال التقرير الحالي بالملف الجديد الذي ستختاره
              </Typography>
            </Alert>
          )}
          
          <Box sx={{ 
            border: '2px dashed #1C8379',
            borderRadius: 2,
            p: 3,
            textAlign: 'center',
            mb: 2,
            bgcolor: selectedFile ? '#E9F8F6' : '#F8F9FA'
          }}>
            <input
              accept=".pdf,.doc,.docx"
              style={{ display: 'none' }}
              id="report-file-upload"
              type="file"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              disabled={uploading}
            />
            <label htmlFor="report-file-upload">
              <Button
                variant="outlined"
                component="span"
                startIcon={uploadDialog.hasExistingReport ? <EditIcon /> : <UploadFileIcon />}
                disabled={uploading}
                sx={{ 
                  fontFamily: "Cairo",
                  fontWeight: 600,
                  borderColor: "#1C8379",
                  color: "#1C8379",
                  "&:hover": {
                    borderColor: "#15645d",
                    bgcolor: "#E9F8F6"
                  }
                }}
              >
                {uploadDialog.hasExistingReport ? 'اختر ملف جديد للتقرير' : 'اختر ملف التقرير'}
              </Button>
            </label>
            
            {selectedFile && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" sx={{ 
                  fontFamily: "Cairo", 
                  color: "#1C8379",
                  fontWeight: 600
                }}>
                  الملف المحدد: {selectedFile.name}
                </Typography>
                <Typography variant="caption" sx={{ 
                  fontFamily: "Cairo", 
                  color: "#666"
                }}>
                  الحجم: {(selectedFile.size / 1024 / 1024).toFixed(2)} ميجابايت
                </Typography>
              </Box>
            )}
          </Box>

          <Typography variant="body2" sx={{ 
            fontFamily: "Cairo", 
            color: "#666",
            textAlign: "center",
            fontSize: '12px'
          }}>
            الملفات المدعومة: PDF, DOC, DOCX • الحد الأقصى: 10 ميجابايت
          </Typography>

          {uploading && (
            <Box sx={{ mt: 2 }}>
              <LinearProgress sx={{ 
                borderRadius: 1,
                height: 8,
                bgcolor: '#E9F8F6',
                '& .MuiLinearProgress-bar': {
                  bgcolor: '#1C8379'
                }
              }} />
              <Typography variant="body2" sx={{ 
                fontFamily: "Cairo", 
                color: "#1C8379",
                textAlign: "center",
                mt: 1
              }}>
                {uploadDialog.hasExistingReport ? 'جاري تحديث التقرير...' : 'جاري رفع التقرير...'}
              </Typography>
            </Box>
          )}
        </DialogContent>
        
        <DialogActions sx={{ p: 3, pt: 0, gap: 2 }}>
          <Button 
            onClick={() => setUploadDialog({ open: false, opportunityId: null, opportunityTitle: '', hasExistingReport: false })}
            disabled={uploading}
            sx={{ 
              fontFamily: "Cairo",
              color: "#666",
              px: 3,
              py: 1
            }}
          >
            إلغاء
          </Button>
          
          <Button
            onClick={handleUploadReport}
            disabled={!selectedFile || uploading}
            variant="contained"
            sx={{ 
              bgcolor: uploadDialog.hasExistingReport ? "#FF9800" : "#1C8379", 
              "&:hover": { bgcolor: uploadDialog.hasExistingReport ? "#F57C00" : "#15645d" }, 
              fontFamily: "Cairo",
              px: 3,
              py: 1,
              fontWeight: 700
            }}
          >
            {uploading 
              ? (uploadDialog.hasExistingReport ? 'جاري التحديث...' : 'جاري الرفع...') 
              : (uploadDialog.hasExistingReport ? 'تحديث التقرير' : 'رفع التقرير')
            }
          </Button>
        </DialogActions>
      </Dialog>

      {/* إشعارات */}
      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={() => setNotification(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setNotification(prev => ({ ...prev, open: false }))}
          severity={notification.severity}
          variant="filled"
          sx={{ fontFamily: 'Cairo' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
