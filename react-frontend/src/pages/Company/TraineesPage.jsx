import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function TraineesPage() {
  // بيانات وهمية للعرض
  const [trainees] = useState([
    {
      id: 1,
      opportunityTitle: "فرصة تدريب برمجة",
      studentName: "محمد أحمد",
      college: "كلية الهندسة",
      universityId: "20210001",
      email: "mohammed@example.com",
    },
    {
      id: 2,
      opportunityTitle: "فرصة تسويق رقمي",
      studentName: "سارة علي",
      college: "كلية الاقتصاد",
      universityId: "20210002",
      email: "sara@example.com",
    },
    // أضف المزيد حسب الحاجة
  ]);

  // حالة البحث والفلتر
  const [search, setSearch] = useState("");
  const [filterCollege, setFilterCollege] = useState("");

  // فلترة البيانات حسب البحث والكلية
  const filtered = trainees.filter(
    t =>
      t.studentName.toLowerCase().includes(search.toLowerCase()) &&
      (filterCollege === "" || t.college === filterCollege)
  );

  // استخراج الكليات من البيانات
  const colleges = [...new Set(trainees.map(t => t.college))];

  return (
    <Box
      sx={{
        bgcolor: "#F8FAFC", // أضف الخلفية مثل باقي الصفحات
        minHeight: "100vh",
        mt: 4,
        px: { xs: 1, md: 4 },
        fontFamily: "Cairo, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 1100, mx: "auto" }}>
        <Typography
          variant="h4"
          fontWeight={900}
          color="#317B74"
          sx={{ mb: 3, textAlign: "center", fontFamily: "Cairo" }}
        >
          قائمة المتدربين
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            mb: 4,
            alignItems: "center",
          }}
        >
          <TextField
            label="ابحث باسم الطالب"
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{
              bgcolor: "#F8FAFC",
              borderRadius: 2,
              fontFamily: "Cairo",
              minWidth: 200,
            }}
          />
          <Select
            value={filterCollege}
            onChange={e => setFilterCollege(e.target.value)}
            displayEmpty
            sx={{
              bgcolor: "#F8FAFC",
              borderRadius: 2,
              fontFamily: "Cairo",
              minWidth: 180,
            }}
          >
            <MenuItem value="">كل الكليات</MenuItem>
            {colleges.map(col => (
              <MenuItem key={col} value={col}>{col}</MenuItem>
            ))}
          </Select>
        </Box>
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: "0 2px 12px #1C837933",
            maxWidth: 1100,
            width: "100%",
            bgcolor: "#F8FAFC",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>عنوان الفرصة</TableCell>
                <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>اسم الطالب</TableCell>
                <TableCell sx={{ fontWeight: 700, fontFamily: "Cairo" }}>الكلية</TableCell>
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
                    <Button
                      variant="contained"
                      sx={{
                        bgcolor: "#1C8379",
                        color: "#fff",
                        borderRadius: 2,
                        fontFamily: "Cairo",
                        fontWeight: 700,
                        px: 2,
                        py: 0.5,
                        boxShadow: "0 2px 8px #1C837933",
                        "&:hover": { bgcolor: "#317B74" },
                      }}
                    >
                      تقييم
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}