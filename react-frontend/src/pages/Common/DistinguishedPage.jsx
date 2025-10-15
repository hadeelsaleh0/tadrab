import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useEffect, useState } from "react";
import StudentProfileModal from './StudentProfileModal';

function DistinguishedCard({ 
  studentId,
  studentName, 
  description, 
  trainingType, 
  companyName, 
  rating, 
  studentEmail,
  onViewProfile 
}) {
  const isMobile = useMediaQuery("(max-width:700px)");

  const generateColor = (name) => {
    const colors = ['#1C8379', '#317B74', '#0F6B63', '#245e5a', '#2E8B57', '#20B2AA', '#008B8B', '#5F9EA0'];
    const index = name ? name.charCodeAt(0) % colors.length : 0;
    return colors[index];
  };

  const studentInitial = studentName?.[0]?.toUpperCase() || 'ط';
  const avatarColor = generateColor(studentName);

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
        <Avatar 
          onClick={() => onViewProfile(studentId)}
          sx={{ 
            width: isMobile ? 56 : 72, 
            height: isMobile ? 56 : 72, 
            border: "3px solid #1C8379",
            cursor: 'pointer',
            transition: 'transform 0.2s',
            bgcolor: avatarColor,
            color: '#fff',
            fontSize: isMobile ? '24px' : '32px',
            fontWeight: 'bold',
            fontFamily: 'Cairo',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 4px 20px rgba(28, 131, 121, 0.4)'
            }
          }}
        >
          {studentInitial}
        </Avatar>
        
        <Box sx={{ flex: 1, textAlign: "right" }}>
          <Typography 
            fontWeight={900} 
            color="#1C8379" 
            sx={{ 
              fontSize: { xs: "17px", md: "24px" },
              cursor: 'pointer',
              '&:hover': { textDecoration: 'underline' }
            }}
            onClick={() => onViewProfile(studentId)}
          >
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
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Button
            variant="contained"
            onClick={() => onViewProfile(studentId)}
            sx={{
              bgcolor: "#1C8379",
              color: "#fff",
              fontFamily: "Cairo",
              fontWeight: 700,
              borderRadius: 2,
              px: 3,
              py: 1,
              fontSize: '12px',
              boxShadow: "0 2px 8px #1C837933",
              "&:hover": { bgcolor: "#15645d" },
            }}
          >
            عرض الملف
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => window.open(`mailto:${studentEmail}`, "_blank")}
            sx={{
              borderColor: "#1C8379",
              color: "#1C8379",
              fontFamily: "Cairo",
              fontWeight: 700,
              borderRadius: 2,
              px: 3,
              py: 1,
              fontSize: '12px',
              "&:hover": { 
                bgcolor: "#E9F8F6",
                borderColor: "#15645d"
              },
            }}
          >
            تواصل
          </Button>
        </Box>
      </Box>
      
      <Typography 
        color="#434E58" 
        sx={{ 
          mt: 1, 
          fontSize: { xs: "13px", md: "15px" }, 
          bgcolor: "#F8FAFC", 
          p: 2, 
          borderRadius: 2,
          fontStyle: 'italic'
        }}
      >
        "{description}"
      </Typography>
    </Card>
  );
}

export default function DistinguishedPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [filterType, setFilterType] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const pageSize = 5;

  const filtered = students.filter(s => {
    const matchesSearch = search === "" || 
      s.studentName?.toLowerCase().includes(search.toLowerCase()) ||
      s.companyName?.toLowerCase().includes(search.toLowerCase());
    
    const matchesType = filterType === "" || 
      (s.trainingType || s.opportunityTitle)?.toLowerCase().includes(filterType.toLowerCase());
    
    return matchesSearch && matchesType;
  });

  const pageCount = Math.ceil(filtered.length / pageSize);

  const toShow = filtered.slice((page - 1) * pageSize, page * pageSize);

  const trainingTypes = [...new Set(students.map(s => s.trainingType || s.opportunityTitle).filter(Boolean))];

  const handleViewProfile = (studentId) => {
    setSelectedStudentId(studentId);
    setProfileModalOpen(true);
  };

  useEffect(() => {
    const fetchDistinguishedStudents = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/distinguished", {
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("بيانات المتميزين من الباكند:", data);
        
        const formattedData = data.map(item => ({
          id: item.id,
          studentId: item.id,
          studentName: item.studentName || "غير محدد",
          companyName: item.companyName || "غير محدد", 
          trainingType: item.trainingType || item.opportunityTitle || item.major || "غير محدد",
          rating: item.rating || 0,
          feedback: item.feedback || "طالب متميز في الأداء والالتزام",
          email: item.email || "",
          opportunityTitle: item.opportunityTitle || "غير محدد"
        }));

        setStudents(formattedData);
      } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
      }
    };

    fetchDistinguishedStudents();
  }, []);

  return (
    <Box sx={{ maxWidth: 1250, width: '100%', mx: "auto", bgcolor: "#E9F8F6", minHeight: '100vh', p: 2 }}>
      <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ textAlign: "center", fontFamily: "Cairo", mb: 3, fontSize: { xs: "24px", md: "40px" } }}>
        🏆 قائمة المتميزين
      </Typography>

      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: "center", justifyContent: "flex-start", gap: 2, mb: 4, px: { xs: 1, md: 3 } }}>
        <select 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
          style={{ 
            width: "200px",
            padding: "12px 18px", 
            borderRadius: "12px", 
            border: "none", 
            fontFamily: "Cairo", 
            fontSize: "17px", 
            fontWeight: "bold", 
            color: "#fff", 
            background: "linear-gradient(90deg,#1C8379 60%,#317B74 100%)" 
          }}
        >
          <option value="" style={{ color: "#317B74", background: "#fff" }}>كل أنواع التدريب</option>
          {trainingTypes.map(type => (
            <option key={type} value={type} style={{ color: "#317B74", background: "#fff" }}>{type}</option>
          ))}
        </select>
        <input 
          type="text" 
          placeholder="ابحث عن طالب أو شركة..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          style={{ 
            width: 260, 
            padding: "12px 18px", 
            borderRadius: "12px", 
            border: "none", 
            fontFamily: "Cairo", 
            fontSize: "17px", 
            fontWeight: "bold", 
            color: "#317B74", 
            background: "#F8FAFC", 
            boxShadow: "0 2px 12px #1C837933" 
          }} 
        />
      </Box>

      <Stack spacing={3}>
        {toShow.map((item) => (
          <DistinguishedCard
            key={item.id}
            studentId={item.studentId}
            studentName={item.studentName}
            description={item.feedback}
            trainingType={item.trainingType || item.opportunityTitle}
            companyName={item.companyName}
            rating={item.rating}
            studentEmail={item.email}
            onViewProfile={handleViewProfile}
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

      {/* مودال ملف الطالب */}
      <StudentProfileModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        studentId={selectedStudentId}
      />
    </Box>
  );
}
