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
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import DownloadIcon from "@mui/icons-material/Download";

export default function StudentRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const translateStatus = (status) => {
    switch (status) {
      case "Pending": return "قيد المراجعة";
      case "Accepted": return "مقبولة";
      case "Rejected": return "مرفوضة";
      default: return status;
    }
  };

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const student = JSON.parse(localStorage.getItem("student"));
        if (!student) return;
        const studentId = student.id;

        // استبدال axios بـ fetch
        const response = await fetch(
          `http://127.0.0.1:8000/api/student/applications?student_id=${studentId}`,
          {
            method: 'GET',
            headers: { 
              'Authorization': `Bearer ${localStorage.getItem("token")}`, 
              'Accept': "application/json",
              'Content-Type': 'application/json'
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        const formattedData = data.map((app) => ({
          id: app.application_id,
          opportunityTitle: app.opportunity?.title || "غير محدد",
          companyName: app.opportunity?.company?.user?.name || "غير محدد",
          status: translateStatus(app.status),
          trainingLetter: false,
          report: false,
        }));

        setRequests(formattedData);
        setFilteredRequests(formattedData);
      } catch (error) {
        console.error("خطأ في جلب الطلبات:", error);
      }
    };

    fetchRequests();
  }, []);

  useEffect(() => {
    let filtered = requests;
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (r) => r.opportunityTitle.toLowerCase().includes(searchQuery.toLowerCase())
          || r.companyName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (statusFilter !== "") {
      filtered = filtered.filter((r) => r.status === statusFilter);
    }
    setFilteredRequests(filtered);
    setCurrentPage(1);
  }, [searchQuery, statusFilter, requests]);

  const getStatusColor = (status) => {
    switch (status) {
      case "مقبولة": return "#4CAF50";
      case "مرفوضة": return "#F44336";
      case "قيد المراجعة": return "#FF9800";
      default: return "#757575";
    }
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentRequests = filteredRequests.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

  return (
    <Box dir="rtl" sx={{ bgcolor: "#E9F8F6", minHeight: "100vh", py: 4, px: 2, fontFamily: "Cairo, system-ui, sans-serif" }}>
      <Typography variant="h4" fontWeight={900} color="#1C8379" sx={{ mb: 4, textAlign: "center" }}>طلباتي</Typography>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="ابحث عن شركة أو عنوان الفرصة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>) }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3, fontFamily: "Cairo" } }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <TextField
            select
            fullWidth
            label="تصفية حسب الحالة"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3, fontFamily: "Cairo" } }}
          >
            <MenuItem value="">الكل</MenuItem>
            <MenuItem value="قيد المراجعة">قيد المراجعة</MenuItem>
            <MenuItem value="مقبولة">مقبولة</MenuItem>
            <MenuItem value="مرفوضة">مرفوضة</MenuItem>
          </TextField>
        </Grid>
      </Grid>

      <Typography variant="body1" color="#666" sx={{ fontFamily: "Cairo", fontWeight: 600, mb: 3 }}>
        عدد الطلبات: {filteredRequests.length}
      </Typography>

      {currentRequests.length === 0 ? (
        <Card sx={{ borderRadius: 4, boxShadow: "0 4px 24px #1C837933", textAlign: "center", py: 6 }}>
          <Typography variant="h6" color="#666" sx={{ fontFamily: "Cairo" }}>لا توجد طلبات متاحة</Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {currentRequests.map((r) => (
            <Grid item xs={12} key={r.id}>
              <Card sx={{ borderRadius: 4, boxShadow: "0 4px 24px #1C837933", transition: "all 0.3s ease", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 8px 32px #1C837944" } }}>
                <CardContent sx={{ p: 4 }}>
                  <Grid container spacing={3} alignItems="center">
                    <Grid item xs={12} md={3}><Typography variant="h6" fontWeight={700} color="#1C8379" sx={{ mb: 1 }}>{r.opportunityTitle}</Typography></Grid>
                    <Grid item xs={12} md={2}><Typography variant="body2" color="#666" sx={{ fontWeight: 600, mb: 0.5 }}>الشركة:</Typography><Typography variant="body1" color="#333" sx={{ fontWeight: 600 }}>{r.companyName}</Typography></Grid>
                    <Grid item xs={12} md={2}><Typography variant="body2" color="#666" sx={{ fontWeight: 600, mb: 0.5 }}>الحالة:</Typography><Chip label={r.status} sx={{ bgcolor: getStatusColor(r.status), color: "#fff", fontFamily: "Cairo", fontWeight: 700 }} /></Grid>
                    <Grid item xs={12} md={2}><Typography variant="body2" color="#666" sx={{ fontWeight: 600, mb: 1 }}>خطاب التدريب:</Typography><Button variant="outlined" startIcon={<DownloadIcon />} disabled={!r.trainingLetter} onClick={() => console.log(`تحميل خطاب التدريب ${r.id}`)} sx={{ fontFamily: "Cairo", fontWeight: 600, borderColor: r.trainingLetter ? "#1C8379" : "#ccc", color: r.trainingLetter ? "#1C8379" : "#ccc", "&:hover": { borderColor: r.trainingLetter ? "#317B74" : "#ccc", bgcolor: r.trainingLetter ? "#E5F6F3" : "transparent" } }}>تحميل</Button></Grid>
                    <Grid item xs={12} md={3}><Typography variant="body2" color="#666" sx={{ fontWeight: 600, mb: 1 }}>التقرير:</Typography><Button variant="outlined" startIcon={<FileDownloadIcon />} disabled={!r.report} onClick={() => console.log(`تحميل تقرير التدريب ${r.id}`)} sx={{ fontFamily: "Cairo", fontWeight: 600, borderColor: r.report ? "#1C8379" : "#ccc", color: r.report ? "#1C8379" : "#ccc", "&:hover": { borderColor: r.report ? "#317B74" : "#ccc", bgcolor: r.report ? "#E5F6F3" : "transparent" } }}>تحميل PDF</Button></Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {Math.ceil(filteredRequests.length / itemsPerPage) > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination count={totalPages} page={currentPage} onChange={(e, val) => setCurrentPage(val)} color="primary" shape="rounded" sx={{ "& .MuiPaginationItem-root": { color: "#1C8379", fontWeight: 600, fontFamily: "Cairo" }, "& .Mui-selected": { bgcolor: "#1C8379 !important", color: "#fff" } }} />
        </Box>
      )}
    </Box>
  );
}
