import React, { useState, useEffect, useMemo } from "react";
import {
  Box, Typography, TextField, MenuItem, Card, CardContent,
  Button, Chip, Pagination, Grid, Avatar, InputAdornment,
  Dialog, DialogTitle, DialogContent, DialogActions,
  Snackbar, Alert, AlertTitle
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import InfoIcon from "@mui/icons-material/Info";

// ← دالة محسنة لحساب المدة
function calculateTrainingDuration(startDate, endDate) {
  if (!startDate || !endDate) {
    return { display: "غير محدد", months: 0, days: 0 };
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { display: "غير محدد", months: 0, days: 0 };
  }

  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const months = Math.floor(diffDays / 30);
  const remainingDays = diffDays % 30;
  
  let display = "";
  
  if (months > 0 && remainingDays > 0) {
    display = `${months} شهر و ${remainingDays} يوم`;
  } else if (months > 0) {
    display = `${months} ${months === 1 ? 'شهر' : 'شهور'}`;
  } else if (remainingDays > 0) {
    display = `${remainingDays} ${remainingDays === 1 ? 'يوم' : 'أيام'}`;
  } else {
    display = "أقل من يوم";
  }
  
  return { display, months, days: diffDays, remainingDays };
}

// ← كومبوننت تأكيد التقديم مع تصميم جميل
function ApplicationConfirmDialog({ open, onClose, onConfirm, item }) {
  if (!item) return null;
  
  const duration = calculateTrainingDuration(item.start_date, item.end_date);
  
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3, overflow: 'hidden' }
      }}
    >
      <Box sx={{ 
        bgcolor: 'linear-gradient(135deg, #1C8379 0%, #15645d 100%)',
        background: 'linear-gradient(135deg, #1C8379 0%, #15645d 100%)',
        color: 'white',
        p: 3,
        textAlign: 'center'
      }}>
        <CheckCircleIcon sx={{ fontSize: 60, mb: 2, opacity: 0.9 }} />
        <Typography variant="h5" sx={{ 
          fontFamily: "Cairo", 
          fontWeight: 700,
          mb: 1
        }}>
          تأكيد التقديم على الفرصة
        </Typography>
        <Typography variant="body2" sx={{ 
          fontFamily: "Cairo", 
          opacity: 0.9
        }}>
          هل أنت متأكد من رغبتك في التقديم؟
        </Typography>
      </Box>
      
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ p: 3 }}>
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            mb: 3,
            p: 2,
            bgcolor: '#F8F9FA',
            borderRadius: 2,
            border: '1px solid #E9F8F6'
          }}>
            <Avatar 
              src={item.company?.image_url || null}
              sx={{ 
                width: 60, 
                height: 60,
                bgcolor: "#1C8379",
                fontSize: '18px',
                fontWeight: 700,
                fontFamily: "Cairo"
              }}
            >
              {item.company?.user?.name?.[0] || 'ش'}
            </Avatar>
            
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ 
                fontFamily: "Cairo", 
                fontWeight: 700, 
                color: "#1C8379",
                mb: 1
              }}>
                {item.title}
              </Typography>
              
              <Typography variant="body1" sx={{ 
                fontFamily: "Cairo", 
                fontWeight: 600,
                color: "#333",
                mb: 1
              }}>
                🏢 {item.company?.user?.name}
              </Typography>
              
              <Typography variant="body2" sx={{ color: "#666" }}>
                📅 المدة: {duration.display}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ 
            bgcolor: '#E3F2FD', 
            p: 2, 
            borderRadius: 2,
            mb: 2,
            textAlign: 'center'
          }}>
            <InfoIcon sx={{ color: '#1976D2', mb: 1 }} />
            <Typography variant="body2" sx={{ 
              color: '#1976D2', 
              fontFamily: "Cairo",
              fontWeight: 600,
              lineHeight: 1.6
            }}>
              سيتم إرسال طلبك للشركة وستحصل على إشعار عند المراجعة
              <br />
              يمكنك متابعة حالة طلبك من صفحة "طلباتي"
            </Typography>
          </Box>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 0, gap: 2 }}>
        <Button 
          onClick={onClose}
          variant="outlined"
          sx={{ 
            fontFamily: "Cairo",
            borderColor: "#ccc",
            color: "#666",
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            "&:hover": {
              borderColor: "#999",
              bgcolor: "#f5f5f5"
            }
          }}
        >
          إلغاء
        </Button>
        
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{ 
            bgcolor: "#1C8379", 
            "&:hover": { bgcolor: "#15645d" }, 
            fontFamily: "Cairo",
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 700,
            boxShadow: '0 4px 12px rgba(28, 131, 121, 0.4)'
          }}
        >
          تأكيد التقديم ✓
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ← OpportunityCard (نفس الكود السابق)
function OpportunityCard({ item, onApply, onMore, hasApplied, applicationStatus }) {
  const duration = calculateTrainingDuration(item.start_date, item.end_date);
  const companyInitial = item.company?.user?.name?.[0] || 'ش';

  const getApplicationButton = () => {
    if (hasApplied) {
      const statusText = {
        'pending': 'قيد المراجعة',
        'accepted': 'مقبول',
        'rejected': 'مرفوض'
      };
      
      const statusColor = {
        'pending': '#FF9800',
        'accepted': '#4CAF50',
        'rejected': '#F44336'
      };
      
      return (
        <Button
          variant="contained"
          size="medium"
          disabled
          sx={{ 
            bgcolor: statusColor[applicationStatus] || '#999', 
            color: '#fff',
            fontFamily: "Cairo", 
            borderRadius: 2,
            px: 3,
            py: 1,
            fontWeight: 700,
            opacity: 0.9
          }}
        >
          {statusText[applicationStatus] || 'تم التقديم'} ✓
        </Button>
      );
    }

    return (
      <Button
        variant="contained"
        size="medium"
        onClick={() => onApply(item)}
        sx={{ 
          bgcolor: "#1C8379", 
          "&:hover": { bgcolor: "#15645d" }, 
          fontFamily: "Cairo", 
          borderRadius: 2,
          px: 3,
          py: 1,
          fontWeight: 700
        }}
      >
        تقديم على الفرصة
      </Button>
    );
  };

  return (
    <Card sx={{ 
      borderRadius: 3, 
      boxShadow: "0 2px 8px rgba(28, 131, 121, 0.1)", 
      "&:hover": { boxShadow: "0 4px 16px rgba(28, 131, 121, 0.2)" },
      border: "1px solid #E9F8F6"
    }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar 
            src={item.company?.image_url || null}
            alt={companyInitial} 
            sx={{ 
              width: 70, 
              height: 70, 
              borderRadius: "50%",
              bgcolor: "#1C8379",
              color: "#fff",
              fontSize: "20px",
              fontWeight: 700,
              fontFamily: "Cairo"
            }}
          >
            {!item.company?.image_url && companyInitial}
          </Avatar>
          
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ 
              fontFamily: "Cairo", 
              fontWeight: 700, 
              color: "#1C8379",
              mb: 1
            }}>
              {item.title || "عنوان الفرصة"}
            </Typography>
            
            <Typography variant="body1" sx={{ 
              fontFamily: "Cairo", 
              fontWeight: 600,
              color: "#333",
              mb: 1
            }}>
              {item.company?.user?.name || "اسم الشركة"}
            </Typography>
            
            <Typography variant="body2" sx={{ color: "#666", mb: 2 }}>
               مجال الشركة: {item.company?.field_of_work || "غير محدد"}
            </Typography>

            <Typography variant="body2" sx={{ 
              color: "#555", 
              mb: 2,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden"
            }}>
              {item.description || "وصف الفرصة التدريبية"}
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
              <Chip 
                label={`📅 من: ${new Date(item.start_date).toLocaleDateString('ar-EG')}`}
                size="small" 
                sx={{ 
                  bgcolor: "#E3F2FD", 
                  color: "#1976D2", 
                  fontFamily: "Cairo",
                  fontWeight: 600
                }} 
              />
              <Chip 
                label={`📅 إلى: ${new Date(item.end_date).toLocaleDateString('ar-EG')}`}
                size="small" 
                sx={{ 
                  bgcolor: "#E8F5E8", 
                  color: "#2E7D32", 
                  fontFamily: "Cairo",
                  fontWeight: 600
                }} 
              />
            </Box>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
              <Chip 
                label={`${item.training_type}`} 
                size="small" 
                sx={{ 
                  bgcolor: "#E9F8F6", 
                  color: "#1C8379", 
                  fontFamily: "Cairo",
                  fontWeight: 600
                }} 
              />
              <Chip 
                label={`⏱️ المدة: ${duration.display}`} 
                size="small" 
                sx={{ 
                  bgcolor: "#FFF3E0", 
                  color: "#F57C00", 
                  fontFamily: "Cairo",
                  fontWeight: 600
                }} 
              />
              {item.max_trainees && (
                <Chip 
                  label={`👥 المقاعد: ${item.max_trainees}`} 
                  size="small" 
                  sx={{ 
                    bgcolor: "#F3E5F5", 
                    color: "#7B1FA2", 
                    fontFamily: "Cairo",
                    fontWeight: 600
                  }} 
                />
              )}
            </Box>

            <Box sx={{ display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
              {getApplicationButton()}
              <Button
                variant="outlined"
                size="medium"
                onClick={() => onMore(item)}
                sx={{ 
                  borderColor: "#1C8379", 
                  color: "#1C8379", 
                  "&:hover": { 
                    bgcolor: "#E9F8F6",
                    borderColor: "#1C8379"
                  }, 
                  fontFamily: "Cairo", 
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  fontWeight: 600
                }}
              >
                عرض التفاصيل
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

// ← OpportunityModal (نفس الكود السابق)
function OpportunityModal({ open, onClose, item, onApply, hasApplied, applicationStatus }) {
  if (!item) return null;

  const duration = calculateTrainingDuration(item.start_date, item.end_date);
  const companyInitial = item.company?.user?.name?.[0] || 'ش';

  const getModalButtons = () => {
    if (hasApplied) {
      const statusText = {
        'pending': 'قيد المراجعة',
        'accepted': 'مقبول',
        'rejected': 'مرفوض'
      };
      
      return (
        <>
          <Button 
            onClick={onClose} 
            sx={{ 
              fontFamily: "Cairo",
              color: "#666",
              px: 4,
              py: 1.5,
              borderRadius: 2
            }}
          >
            إغلاق
          </Button>
          
          <Button
            variant="contained"
            disabled
            sx={{ 
              bgcolor: applicationStatus === 'accepted' ? '#4CAF50' : 
                      applicationStatus === 'rejected' ? '#F44336' : '#FF9800',
              fontFamily: "Cairo",
              px: 4,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700
            }}
          >
            {statusText[applicationStatus] || 'تم التقديم'} ✓
          </Button>
        </>
      );
    }

    return (
      <>
        <Button 
          onClick={onClose} 
          sx={{ 
            fontFamily: "Cairo",
            color: "#666",
            px: 4,
            py: 1.5,
            borderRadius: 2
          }}
        >
          إغلاق
        </Button>
        <Button
          variant="contained"
          onClick={() => onApply(item)}
          sx={{ 
            bgcolor: "#1C8379", 
            "&:hover": { bgcolor: "#15645d" }, 
            fontFamily: "Cairo",
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 700
          }}
        >
          تقديم على الفرصة
        </Button>
      </>
    );
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ 
        fontFamily: "Cairo", 
        fontWeight: 700, 
        color: "#1C8379",
        fontSize: "24px",
        textAlign: "center"
      }}>
        تفاصيل فرصة التدريب
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ display: "flex", gap: 3, mb: 4 }}>
          <Avatar 
            src={item.company?.image_url || null}
            alt={companyInitial} 
            sx={{ 
              width: 100, 
              height: 100, 
              borderRadius: "50%",
              bgcolor: "#1C8379",
              color: "#fff",
              fontSize: "32px",
              fontWeight: 700,
              fontFamily: "Cairo"
            }}
          >
            {!item.company?.image_url && companyInitial}
          </Avatar>
          
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ 
              color: "#1C8379", 
              fontFamily: "Cairo", 
              fontWeight: 700, 
              mb: 2
            }}>
              {item.title || "عنوان الفرصة"}
            </Typography>
            
            <Typography variant="h6" sx={{ 
              fontFamily: "Cairo", 
              fontWeight: 600,
              color: "#333",
              mb: 1
            }}>
              🏢 {item.company?.user?.name || "اسم الشركة"}
            </Typography>
            
            <Typography variant="body1" sx={{ color: "#666", mb: 2 }}>
              <strong> مجال الشركة:</strong> {item.company?.field_of_work || "غير محدد"}
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 3 }}>
              <Chip 
                label={`نوع التدريب: ${item.training_type}`} 
                sx={{ 
                  bgcolor: "#E9F8F6", 
                  color: "#1C8379", 
                  fontFamily: "Cairo",
                  fontWeight: 600
                }} 
              />
              <Chip 
                label={`⏱️ مدة التدريب: ${duration.display}`} 
                sx={{ 
                  bgcolor: "#FFF3E0", 
                  color: "#F57C00", 
                  fontFamily: "Cairo",
                  fontWeight: 600
                }} 
              />
              {item.max_trainees && (
                <Chip 
                  label={`المقاعد المتاحة: ${item.max_trainees}`} 
                  sx={{ 
                    bgcolor: "#F3E5F5", 
                    color: "#7B1FA2", 
                    fontFamily: "Cairo",
                    fontWeight: 600
                  }} 
                />
              )}
            </Box>
          </Box>
        </Box>

        {/* وصف الفرصة */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ 
            fontFamily: "Cairo", 
            fontWeight: 700, 
            color: "#1C8379",
            mb: 2
          }}>
            📝 وصف الفرصة:
          </Typography>
          <Typography variant="body1" sx={{ 
            color: "#555", 
            fontFamily: "Cairo",
            lineHeight: 1.8,
            bgcolor: "#F8F9FA",
            p: 2,
            borderRadius: 2
          }}>
            {item.description || "وصف الفرصة التدريبية وما سيتعلمه الطالب خلال هذه الفترة."}
          </Typography>
        </Box>

        {/* معلومات الشركة */}
        {item.company?.description && (
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ 
              fontFamily: "Cairo", 
              fontWeight: 700, 
              color: "#1C8379",
              mb: 2
            }}>
              🏢 عن الشركة:
            </Typography>
            <Typography variant="body1" sx={{ 
              color: "#555", 
              fontFamily: "Cairo",
              lineHeight: 1.8,
              bgcolor: "#F8F9FA",
              p: 2,
              borderRadius: 2
            }}>
              {item.company.description}
            </Typography>
          </Box>
        )}

        {/* تفاصيل التواريخ والمدة */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ 
            fontFamily: "Cairo", 
            fontWeight: 700, 
            color: "#1C8379",
            mb: 2
          }}>
            📅 تفاصيل التوقيت:
          </Typography>
          
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
            <Box sx={{ bgcolor: "#E3F2FD", p: 2, borderRadius: 2, textAlign: "center" }}>
              <Typography variant="body2" sx={{ color: "#1976D2", fontFamily: "Cairo", fontWeight: 600 }}>
                📅 تاريخ البداية
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: "Cairo", color: "#1976D2" }}>
                {new Date(item.start_date).toLocaleDateString('ar-EG') || "غير محدد"}
              </Typography>
            </Box>
            
            <Box sx={{ bgcolor: "#E8F5E8", p: 2, borderRadius: 2, textAlign: "center" }}>
              <Typography variant="body2" sx={{ color: "#2E7D32", fontFamily: "Cairo", fontWeight: 600 }}>
                📅 تاريخ النهاية
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: "Cairo", color: "#2E7D32" }}>
                {new Date(item.end_date).toLocaleDateString('ar-EG') || "غير محدد"}
              </Typography>
            </Box>
            
            <Box sx={{ bgcolor: "#FFF3E0", p: 2, borderRadius: 2, textAlign: "center" }}>
              <Typography variant="body2" sx={{ color: "#F57C00", fontFamily: "Cairo", fontWeight: 600 }}>
                ⏱️ إجمالي المدة
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700, fontFamily: "Cairo", color: "#F57C00" }}>
                {duration.display}
              </Typography>
              <Typography variant="caption" sx={{ color: "#F57C00", fontFamily: "Cairo" }}>
                ({duration.days} يوم)
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 0, justifyContent: "center", gap: 2 }}>
        {getModalButtons()}
      </DialogActions>
    </Dialog>
  );
}

export default function StudentOpportunityPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("الكل");
  const [page, setPage] = useState(1);
  const [opportunities, setOpportunities] = useState([]);
  const [allOpportunities, setAllOpportunities] = useState([]);
  const [applications, setApplications] = useState({});
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  
  // ← حالات الإشعارات الجديدة
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    severity: 'success',
    title: ''
  });
  
  // ← حالة تأكيد التقديم
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    item: null
  });
  
  const itemsPerPage = 7;

  // ← دالة عرض الإشعارات الجميلة
  const showNotification = (message, severity = 'success', title = '') => {
    setNotification({
      open: true,
      message,
      severity,
      title
    });
  };

  // ← دالة إغلاق الإشعار
  const handleCloseNotification = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setNotification(prev => ({ ...prev, open: false }));
  };

  // ← جلب أنواع التدريب من كل الفرص
  const availableTrainingTypes = useMemo(() => {
    if (!allOpportunities.length) return [];
    
    const types = [...new Set(allOpportunities.map(opp => opp.training_type).filter(Boolean))];
    return types.sort();
  }, [allOpportunities]);

  // ← جلب كل الفرص
  const fetchAllOpportunities = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/student/opportunities`, { // ← غير من get-opportunities إلى opportunities
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setAllOpportunities(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('❌ Error fetching all opportunities:', error);
      setAllOpportunities([]);
      showNotification(
        'حدث خطأ أثناء تحميل الفرص. يرجى إعادة تحميل الصفحة.',
        'error',
        'خطأ في التحميل'
      );
    }
  };

  // ← جلب حالة التطبيقات
  const fetchApplicationStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return {};
      }

      const response = await fetch(`http://127.0.0.1:8000/api/student/application-status`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setApplications(data.applications || {});
        return data.applications || {};
      } else {
        setApplications({});
        return {};
      }
    } catch (error) {
      console.error('❌ Error fetching application status:', error);
      setApplications({});
      return {};
    }
  };

  // ← دالة للحصول على أحدث حالة التطبيقات
  const getCurrentApplicationStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return {};

      const response = await fetch(`http://127.0.0.1:8000/api/student/application-status`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        const currentApps = data.applications || {};
        setApplications(currentApps);
        return currentApps;
      }
      return {};
    } catch (error) {
      console.error('❌ Error getting current application status:', error);
      return {};
    }
  };

  // ← فلترة الفرص محلياً
  const filteredOpportunities = useMemo(() => {
    let filtered = [...allOpportunities];

    // فلترة حسب البحث
    if (q) {
      filtered = filtered.filter(item => {
        const searchTerm = q.toLowerCase();
        return (
          item.title?.toLowerCase().includes(searchTerm) ||
          item.description?.toLowerCase().includes(searchTerm) ||
          item.company?.user?.name?.toLowerCase().includes(searchTerm) ||
          item.company?.field_of_work?.toLowerCase().includes(searchTerm)
        );
      });
    }

    // فلترة حسب نوع التدريب
    if (type && type !== "الكل") {
      filtered = filtered.filter(item => item.training_type === type);
    }

    return filtered;
  }, [allOpportunities, q, type]);

  // ← تحديث الفرص المعروضة
  useEffect(() => {
    setOpportunities(filteredOpportunities);
  }, [filteredOpportunities]);

  // ← تحميل البيانات
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        await fetchAllOpportunities();
        await fetchApplicationStatus();
      } catch (error) {
        console.error('❌ Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // ← إعادة تعيين الصفحة عند تغيير الفلاتر
  useEffect(() => {
    setPage(1);
  }, [q, type]);

  const totalPages = Math.max(1, Math.ceil(opportunities.length / itemsPerPage));
  const paged = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    const result = opportunities.slice(start, start + itemsPerPage);
    return result;
  }, [opportunities, page]);

  // ← دالة بدء عملية التقديم (عرض تأكيد) - نسخة واحدة فقط
  const handleApplyClick = async (item) => {
    const opportunityId = item.opportunity_id;
    
    if (!opportunityId) {
      showNotification(
        'خطأ في معرف الفرصة. يرجى إعادة تحميل الصفحة.',
        'error',
        'خطأ في البيانات'
      );
      return;
    }
    
    // ← جلب أحدث حالة التطبيقات من الخادم
    const currentApplications = await getCurrentApplicationStatus();
    
    if (currentApplications[opportunityId]) {
      const status = currentApplications[opportunityId].status;
      const statusText = {
        'pending': 'قيد المراجعة',
        'accepted': 'مقبول',
        'rejected': 'مرفوض'
      };
      
      showNotification(
        `لقد سبق وأن قدمت على هذه الفرصة.\n\nحالة طلبك: ${statusText[status] || status}\n\nيمكنك متابعة حالة طلبك من صفحة "طلباتي".`,
        'warning',
        'تم التقديم بالفعل ✓'
      );
      return;
    }

    // ← عرض مربع التأكيد إذا لم يكن مقدماً
    setConfirmDialog({
      open: true,
      item: item
    });
  };

  // ← دالة التقديم الفعلية
  const executeApplication = async (item) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        showNotification(
          'يرجى تسجيل الدخول أولاً للتقديم على الفرص',
          'error',
          'غير مسجل الدخول'
        );
        return;
      }

      const opportunityId = item.opportunity_id;

      if (!opportunityId) {
        showNotification(
          'خطأ في معرف الفرصة. يرجى إعادة تحميل الصفحة.',
          'error',
          'خطأ في البيانات'
        );
        return;
      }

      // ← تحقق أخير من الخادم
      const latestApps = await getCurrentApplicationStatus();
      if (latestApps[opportunityId]) {
        setConfirmDialog({ open: false, item: null });
        showNotification(
          'تم اكتشاف أنك قدمت على هذه الفرصة مؤخراً. تم تحديث حالة طلباتك.',
          'info',
          'تم التقديم بالفعل'
        );
        return;
      }

      const payload = {
        opportunity_id: opportunityId,
      };

      const response = await fetch('http://127.0.0.1:8000/api/student/apply', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      // ← إغلاق مربع التأكيد
      setConfirmDialog({ open: false, item: null });

      if (!response.ok) {
        if (response.status === 400 && data.message && data.message.includes('سبق وأن قدمت')) {
          await fetchApplicationStatus();
          showNotification(
            'تم اكتشاف أنك قدمت على هذه الفرصة مسبقاً. تم تحديث حالة طلباتك.',
            'info',
            'تم التقديم بالفعل ✓'
          );
        } else if (response.status === 404) {
          showNotification(
            'الفرصة المطلوبة غير موجودة أو لم تعد متاحة.',
            'error',
            'فرصة غير متاحة'
          );
        } else {
          showNotification(
            data.message || 'حدث خطأ أثناء التقديم. يرجى المحاولة مرة أخرى.',
            'error',
            'فشل التقديم'
          );
        }
        return;
      }

      // ← إشعار نجح التقديم
      showNotification(
        `تم إرسال طلبك بنجاح على فرصة "${data.opportunity_title || item.title}" في شركة "${data.company_name || item.company?.user?.name}". سيتم مراجعته قريباً وستحصل على إشعار بالنتيجة.`,
        'success',
        'تم التقديم بنجاح! 🎉'
      );
      
      // ← تحديث حالة التطبيقات فوراً
      setApplications(prev => ({
        ...prev,
        [opportunityId]: {
          status: 'pending',
          applied_at: new Date().toISOString(),
          id: data.application_id
        }
      }));
      
      // ← إغلاق المودال إذا كان مفتوح
      if (open) {
        setOpen(false);
      }

      // ← جلب أحدث البيانات للتأكد
      setTimeout(() => {
        fetchApplicationStatus();
      }, 1000);
      
    } catch (error) {
      console.error('❌ Error applying:', error);
      setConfirmDialog({ open: false, item: null });
      showNotification(
        'حدث خطأ في الشبكة. يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.',
        'error',
        'خطأ في الشبكة'
      );
    }
  };

  const onMore = (item) => { 
    setSelected(item); 
    setOpen(true); 
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8F9FA" }}>
      <Box sx={{ flex: 1, p: 4 }}>
        <Typography variant="h4" sx={{ 
          fontFamily: "Cairo", 
          fontWeight: 900, 
          color: "#1C8379", 
          mb: 1,
          textAlign: "center"
        }}>
          فرص التدريب المتاحة
        </Typography>
        
        <Typography variant="body1" sx={{ 
          fontFamily: "Cairo", 
          color: "#666", 
          mb: 4,
          textAlign: "center",
          fontSize: "16px"
        }}>
          اكتشف أفضل فرص التدريب وابدأ رحلتك المهنية مع أفضل الشركات
        </Typography>

        {/* شريط البحث والفلاتر */}
        <Box sx={{ 
          display: "flex", 
          gap: 2, 
          mb: 4,
          flexDirection: { xs: "column", sm: "row" }
        }}>
          <TextField
            placeholder="ابحث عن شركة أو عنوان الفرصة..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            InputProps={{ 
              startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> 
            }}
            sx={{ 
              flex: 1, 
              "& .MuiOutlinedInput-root": { 
                borderRadius: 3, 
                fontFamily: "Cairo",
                bgcolor: "#fff"
              } 
            }}
          />

          <TextField
            select
            label="نوع التدريب"
            value={type}
            onChange={(e) => setType(e.target.value)}
            disabled={loading}
            sx={{ 
              width: { xs: "100%", sm: 220 }, 
              "& .MuiOutlinedInput-root": { 
                borderRadius: 3, 
                fontFamily: "Cairo",
                bgcolor: "#fff"
              } 
            }}
          >
            <MenuItem value="الكل">جميع الأنواع</MenuItem>
            
            {availableTrainingTypes.map((trainingType) => (
              <MenuItem key={trainingType} value={trainingType}>
                {trainingType}
              </MenuItem>
            ))}
            
            {availableTrainingTypes.length === 0 && !loading && (    
              <MenuItem disabled>لا توجد أنواع تدريب متاحة</MenuItem>
            )}
          </TextField>
        </Box>

        {/* عرض معلومات الفلترة */}
        {(type !== "الكل" || q) && (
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
              🔍 تم الفلترة حسب: 
              {type !== "الكل" && <strong> نوع التدريب: {type}</strong>}
              {q && <strong> البحث: "{q}"</strong>}
              • عدد النتائج: <strong>{opportunities.length}</strong>
              
              <Button 
                size="small" 
                onClick={() => { 
                  setType("الكل"); 
                  setQ(""); 
                  setPage(1); 
                }}
                sx={{ 
                  ml: 2, 
                  color: "#1C8379", 
                  fontSize: "12px",
                  fontFamily: "Cairo"
                }}
              >
                إلغاء كل الفلاتر ✕
              </Button>
            </Typography>
          </Box>
        )}

        {/* النتائج */}
        {loading ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography sx={{ color: "#666", fontFamily: "Cairo", fontSize: "18px" }}>
              جاري تحميل الفرص المتاحة...
            </Typography>
          </Box>
        ) : (
          <>
            {opportunities.length > 0 && (
              <Typography sx={{ 
                color: "#666", 
                fontFamily: "Cairo", 
                mb: 3,
                fontSize: "14px"
              }}>
                تم العثور على {opportunities.length} فرصة متاحة
                {type !== "الكل" && ` من نوع "${type}"`}
                {q && ` تحتوي على "${q}"`}
              </Typography>
            )}

            <Grid container spacing={3}>
              {paged.length ? paged.map(item => {
                const opportunityId = item.opportunity_id;
                const hasApplied = !!applications[opportunityId];
                const applicationStatus = applications[opportunityId]?.status;
                
                return (
                  <Grid item xs={12} key={item.opportunity_id}>
                    <OpportunityCard 
                      item={item} 
                      onApply={handleApplyClick}
                      onMore={onMore}
                      hasApplied={hasApplied}
                      applicationStatus={applicationStatus}
                    />
                  </Grid>
                );
              }) : (
                <Grid item xs={12}>
                  <Box sx={{ 
                    textAlign: "center", 
                    py: 8,
                    bgcolor: "#fff",
                    borderRadius: 3,
                    border: "1px solid #E9F8F6"
                  }}>
                    <Typography sx={{ 
                      color: "#666", 
                      fontFamily: "Cairo",
                      fontSize: "18px",
                      mb: 2
                    }}>
                      {type !== "الكل" || q
                        ? "لا توجد فرص تطابق معايير البحث المحددة" 
                        : "لا توجد فرص متاحة حالياً"
                      }
                    </Typography>
                    <Typography sx={{ 
                      color: "#999", 
                      fontFamily: "Cairo",
                      fontSize: "14px"
                    }}>
                      جرب تغيير معايير البحث أو تحقق لاحقاً من الفرص الجديدة
                    </Typography>
                  </Box>
                </Grid>
              )}
            </Grid>

            {opportunities.length > itemsPerPage && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(e, newPage) => setPage(newPage)}
                  color="primary"
                  shape="rounded"
                  size="large"
                  sx={{
                    "& .MuiPaginationItem-root": { 
                      color: '#1C8379', 
                      fontWeight: 600, 
                      fontFamily: "Cairo",
                      fontSize: "16px"
                    },
                    "& .Mui-selected": { 
                      bgcolor: '#1C8379 !important', 
                      color: '#fff' 
                    }
                  }}
                />
              </Box>
            )}
          </>
        )}

        {/* مودال تفاصيل الفرصة */}
        <OpportunityModal 
          open={open} 
          onClose={() => setOpen(false)} 
          item={selected} 
          onApply={handleApplyClick}
          hasApplied={!!applications[selected?.opportunity_id]}
          applicationStatus={applications[selected?.opportunity_id]?.status}
        />
        
        {/* مودال تأكيد التقديم */}
        <ApplicationConfirmDialog
          open={confirmDialog.open}
          onClose={() => setConfirmDialog({ open: false, item: null })}
          onConfirm={() => executeApplication(confirmDialog.item)}
          item={confirmDialog.item}
        />

        {/* الإشعارات الجميلة */}
        <Snackbar
          open={notification.open}
          autoHideDuration={6000}
          onClose={handleCloseNotification}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          sx={{ top: { xs: '20px', sm: '24px' } }}
        >
          <Alert
            onClose={handleCloseNotification}
            severity={notification.severity}
            variant="filled"
            icon={
              notification.severity === 'success' ? <CheckCircleIcon fontSize="inherit" /> :
              notification.severity === 'error' ? <ErrorIcon fontSize="inherit" /> :
              notification.severity === 'warning' ? <WarningIcon fontSize="inherit" /> :
              <InfoIcon fontSize="inherit" />
            }
            sx={{
              fontFamily: 'Cairo',
              borderRadius: 2,
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              minWidth: '300px',
              maxWidth: '600px',
              '& .MuiAlert-message': {
                padding: '8px 0'
              }
            }}
          >
            {notification.title && (
              <AlertTitle sx={{ 
                fontWeight: 700, 
                fontSize: '16px',
                fontFamily: 'Cairo'
              }}>
                {notification.title}
              </AlertTitle>
            )}
            <Typography sx={{ 
              fontFamily: 'Cairo',
              fontSize: '14px',
              lineHeight: 1.5
            }}>
              {notification.message}
            </Typography>
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}
