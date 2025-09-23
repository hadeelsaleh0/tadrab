import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Pagination from "@mui/material/Pagination";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

function Th({ children }) { return <TableCell sx={{ fontWeight: 700, bgcolor: "#F9FAFB", fontFamily: "Cairo" }}>{children}</TableCell>; }
function Td({ children }) { return <TableCell sx={{ py: 1.5, fontFamily: "Cairo" }}>{children}</TableCell>; }

function makeFakeRows(total, perPage, page) {
  const start = (page - 1) * perPage + 1;
  const len = Math.min(perPage, Math.max(0, total - start + 1));
  return Array.from({ length: len }, (_, i) => ({ id: start + i, studentId: `2025${String(start + i).padStart(4, "0")}`, name: `اسم الطالب ${start + i}`, email: `student${start + i}@univ.edu` }));
}

export default function RequestsPage() {
  const total = 23;
  const perPage = 5;
  const [page, setPage] = React.useState(1);
  const pageRows = React.useMemo(() => makeFakeRows(total, perPage, page), [total, perPage, page]);
  const pageCount = Math.ceil(total / perPage);

  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("");

  return (
    <Box sx={{ width: '100%', maxWidth: 1200, mx: "auto" }}>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ fontSize: { xs: 28, md: 38 }, textAlign: 'center', fontFamily: "Cairo" }}>
          طلبات التدريب
        </Typography>

        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mb: 1, alignItems: "center", justifyContent: 'flex-start' }}>
          
          {/* قائمة الفلتر المصممة بالتصميم الجديد */}
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            style={{
              minWidth: "180px",
              padding: "12px 18px",
              borderRadius: "12px",
              border: "none",
              fontFamily: "Cairo, sans-serif",
              fontSize: "16px",
              fontWeight: "bold",
              // ✨ التعديل الجديد: خط أبيض وخلفية خضراء دائماً ✨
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
            <option value="" style={{ color: "#317B74", background: "#fff" }}>فلتر بالفرصة</option>
            <option value="1" style={{ color: "#317B74", background: "#fff" }}>عنوان الفرصة 1</option>
            <option value="2" style={{ color: "#317B74", background: "#fff" }}>عنوان الفرصة 2</option>
          </select>

          {/* حقل البحث المصمم */}
          <input
            type="text"
            placeholder="ابحث بالاسم أو الرقم..."
            value={search}
            onChange={e => setSearch(e.target.value)}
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
              textAlign: "right",
            }}
          />
        </Box>

        <Card sx={{ borderRadius: 3, boxShadow: "0 4px 24px #1C83791A" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <Th>تعديل</Th>
                  <Th>الرقم الجامعي</Th>
                  <Th>الإيميل</Th>
                  <Th>الكلية</Th>
                  <Th>اسم الطالب</Th>
                  <Th>عنوان الفرصة</Th>
                </TableRow>
              </TableHead>
              <TableBody>
                {pageRows.map((row) => (
                  <TableRow key={row.id}>
                    <Td><Button size="small" variant="outlined" sx={{ color: "#1C8379", borderColor: "#1C8379", borderRadius: 2, px: 2, fontWeight: 600, '&:hover': { bgcolor: "#e6f7f1" } }}>تعديل</Button></Td>
                    <Td>{row.studentId}</Td>
                    <Td>{row.email}</Td>
                    <Td>{`كلية ${((row.id % 4) + 1)}`}</Td>
                    <Td>{row.name}</Td>
                    <Td>{`عنوان الفرصة ${row.id}`}</Td>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
            <Pagination count={pageCount} page={page} onChange={(_, val) => setPage(val)} color="primary" shape="rounded" sx={{ '& .MuiPaginationItem-root': { color: '#1C8379', fontWeight: 600, fontFamily: "Cairo" }, '& .Mui-selected': { bgcolor: '#1C8379 !important', color: '#fff' } }} />
          </Box>
        </Card>
      </Stack>
    </Box>
  );
}
