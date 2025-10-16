import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Avatar,
  Button,
  Grid,
  Chip,
  CircularProgress,
  Alert,
  Divider,
  Paper
} from '@mui/material';
import {
  Download as DownloadIcon,
  School as SchoolIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Grade as GradeIcon,
  Person as PersonIcon
} from '@mui/icons-material';

const StudentProfileModal = ({ open, onClose, studentId }) => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open && studentId) {
      fetchStudentProfile();
    }
  }, [open, studentId]);

  const fetchStudentProfile = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`http://127.0.0.1:8000/api/student-profile/${studentId}`, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('فشل في جلب بيانات الطالب');
      }

      const data = await response.json();
      setStudent(data);

    } catch (error) {
      console.error('Error fetching student profile:', error);
      setError(error.message || 'حدث خطأ في جلب البيانات');
    } finally {
      setLoading(false);
    }
  };

  const downloadCV = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/download-cv/${studentId}`, {
        method: 'GET'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'فشل في تحميل السيرة الذاتية');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `CV_${student?.name || 'student'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error('Error downloading CV:', error);
      alert(error.message || 'حدث خطأ في تحميل السيرة الذاتية');
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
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
          fontSize: "24px",
          pb: 2
        }}
      >
        👤 ملف الطالب الشخصي
      </DialogTitle>

      <DialogContent sx={{ py: 3 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress sx={{ color: '#1C8379' }} />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ fontFamily: 'Cairo' }}>
            {error}
          </Alert>
        ) : student ? (
          <Box>
            {/* معلومات أساسية */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: '#F8FAFC' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    border: '3px solid #1C8379',
                    fontSize: '32px',
                    bgcolor: '#1C8379',
                    color: '#fff',
                    fontFamily: 'Cairo',
                    fontWeight: 'bold'
                  }}
                >
                  {student.name?.[0]?.toUpperCase() || 'ط'}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: 'Cairo',
                      fontWeight: 700,
                      color: '#1C8379',
                      mb: 1
                    }}
                  >
                    {student.name}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      icon={<PersonIcon />}
                      label={`الرقم الجامعي: ${student.university_id_number}`}
                      sx={{
                        fontFamily: 'Cairo',
                        bgcolor: '#E9F8F6',
                        color: '#1C8379'
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* معلومات الاتصال */}
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <EmailIcon sx={{ color: '#1C8379' }} />
                    <Typography sx={{ fontFamily: 'Cairo', fontWeight: 600 }}>
                      البريد الإلكتروني:
                    </Typography>
                    <Typography sx={{ fontFamily: 'Cairo' }}>
                      {student.email}
                    </Typography>
                  </Box>
                </Grid>
                
                {student.phone && (
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <PhoneIcon sx={{ color: '#1C8379' }} />
                      <Typography sx={{ fontFamily: 'Cairo', fontWeight: 600 }}>
                        الهاتف:
                      </Typography>
                      <Typography sx={{ fontFamily: 'Cairo' }}>
                        {student.phone}
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </Paper>

            {/* معلومات أكاديمية */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: '#F8FAFC' }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: 'Cairo',
                  fontWeight: 700,
                  color: '#1C8379',
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <SchoolIcon /> المعلومات الأكاديمية
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography sx={{ fontFamily: 'Cairo', fontWeight: 600, color: '#666' }}>
                    الكلية:
                  </Typography>
                  <Typography sx={{ fontFamily: 'Cairo', mb: 2 }}>
                    {student.faculty || 'غير محدد'}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography sx={{ fontFamily: 'Cairo', fontWeight: 600, color: '#666' }}>
                    التخصص:
                  </Typography>
                  <Typography sx={{ fontFamily: 'Cairo', mb: 2 }}>
                    {student.major || 'غير محدد'}
                  </Typography>
                </Grid>

                {student.gpa && (
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <GradeIcon sx={{ color: '#1C8379' }} />
                      <Typography sx={{ fontFamily: 'Cairo', fontWeight: 600 }}>
                        المعدل التراكمي: {student.gpa}
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </Paper>

            {/* السيرة الذاتية */}
            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: '#F8FAFC' }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: 'Cairo',
                  fontWeight: 700,
                  color: '#1C8379',
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                📄 السيرة الذاتية
              </Typography>

              {student.cv ? (
                <Box sx={{ textAlign: 'center' }}>
                  <Typography sx={{ fontFamily: 'Cairo', mb: 2, color: '#666' }}>
                    السيرة الذاتية متوفرة للتحميل
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<DownloadIcon />}
                    onClick={downloadCV}
                    sx={{
                      fontFamily: 'Cairo',
                      fontWeight: 600,
                      bgcolor: '#1C8379',
                      '&:hover': { bgcolor: '#15645d' },
                      px: 4,
                      py: 1.5,
                      borderRadius: 3
                    }}
                  >
                    تحميل السيرة الذاتية
                  </Button>
                </Box>
              ) : (
                <Alert severity="info" sx={{ fontFamily: 'Cairo' }}>
                  لم يتم رفع سيرة ذاتية من قبل الطالب
                </Alert>
              )}
            </Paper>
          </Box>
        ) : null}
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
        <Button
          onClick={onClose}
          sx={{
            fontFamily: 'Cairo',
            fontWeight: 600,
            color: '#666',
            px: 4,
            py: 1.5,
            borderRadius: 3
          }}
        >
          إغلاق
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StudentProfileModal;