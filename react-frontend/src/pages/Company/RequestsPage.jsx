import * as React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Pagination from "@mui/material/Pagination";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

/**
 * صفحة الطلبات (بدون سايدبار داخلي)
 */
export default function RequestsPage() {
  const total = 23; // إجمالي السجلات (تجريبي)
  const perPage = 5;
  const [page, setPage] = React.useState(1);
  const pageCount = Math.ceil(total / perPage);
  const pageRows = React.useMemo(() => makeFakeRows(total, perPage, page), [total, perPage, page]);

  // قوائم البحث والفلتر
  const [searchAnchor, setSearchAnchor] = React.useState(null);
  const [filterAnchor, setFilterAnchor] = React.useState(null);

  const handleSearchClick = (event) => {
    setSearchAnchor(event.currentTarget);
  };
  const handleFilterClick = (event) => {
    setFilterAnchor(event.currentTarget);
  };
  const closeMenus = () => {
    setSearchAnchor(null);
    setFilterAnchor(null);
  };

  return (
    <Box dir="rtl" sx={{ bgcolor: "#fff", minHeight: "100vh", p: 2, fontFamily: "Cairo, system-ui, sans-serif" }}>
      <Box sx={{ width: '100%', maxWidth: 1100, mx: "auto" }}>
        <Stack spacing={2}>
          <Typography variant="h4" fontWeight={900} sx={{ color: "#009379", fontSize: { xs: 28, md: 38, lg: 44 }, textAlign: 'center' }}>طلبات</Typography>

          {/* أزرار البحث والفلتر */}
          <Card sx={{ borderRadius: 3, bgcolor: "#F8FAFC" }}>
            <CardContent>
              <Stack direction="row" justifyContent="center" alignItems="center">
                <Button 
                  variant="contained" 
                  onClick={handleSearchClick}
                  sx={{ bgcolor: "#009379", '&:hover': { bgcolor: "#007a63" }, borderRadius: 2, px: 4, mx: 8, minWidth: 120 }}
                >بحث</Button>
                <Box sx={{ width: { xs: 30, sm: 80, md: 180 } }} />
                <Button 
                  variant="outlined" 
                  onClick={handleFilterClick}
                  sx={{ color: "#009379", borderColor: "#009379", borderRadius: 2, px: 4, minWidth: 120, '&:hover': { bgcolor: "#e6f7f1", borderColor: "#007a63" } }}
                >فلتر</Button>
              </Stack>
            </CardContent>
          </Card>

          {/* قائمة البحث */}
          <Menu anchorEl={searchAnchor} open={Boolean(searchAnchor)} onClose={closeMenus}>
            <MenuItem onClick={closeMenus}>الرقم الجامعي</MenuItem>
            <MenuItem onClick={closeMenus}>اسم الطالب</MenuItem>
          </Menu>

          {/* قائمة الفلتر */}
          <Menu anchorEl={filterAnchor} open={Boolean(filterAnchor)} onClose={closeMenus}>
            <MenuItem onClick={closeMenus}>عنوان الفرصة 1</MenuItem>
            <MenuItem onClick={closeMenus}>عنوان الفرصة 2</MenuItem>
            <MenuItem onClick={closeMenus}>عنوان الفرصة 3</MenuItem>
          </Menu>

          {/* الجدول */}
          <Card sx={{ borderRadius: 3, bgcolor: "#F8FAFC" }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <Th>تعديل</Th>
                    <Th>الرقم الجامعي</Th>
                    <Th>الإيميل</Th>
                    <Th>الكلية</Th>
                    <Th>اسم الطالب</Th>
                    <Th>حقل إضافي</Th>
                    <Th>عنوان الفرصة</Th>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Array.from({ length: perPage }).map((_, i) => {
                    const row = pageRows[i];
                    return (
                      <TableRow key={i}>
                        <Td>
                          <Button 
                            size="small" 
                            variant="outlined" 
                            sx={{ color: "#009379", borderColor: "#009379", borderRadius: 2, px: 2, fontWeight: 600, '&:hover': { bgcolor: "#e6f7f1", borderColor: "#007a63" } }}
                          >تعديل</Button>
                        </Td>
                        <Td>{row ? row.studentId : ""}</Td>
                        <Td>{row ? row.email : ""}</Td>
                        <Td>{row ? `كلية ${((row.id % 4) + 1)}` : ""}</Td>
                        <Td>{row ? row.name : ""}</Td>
                        <Td></Td>
                        <Td>{row ? `عنوان الفرصة ${row.id}` : ""}</Td>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            {/* التعداد */}
            <Box sx={{ display: "flex", justifyContent: "center", py: 1 }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_, val) => setPage(val)}
                siblingCount={0}
                boundaryCount={1}
                color="primary"
                shape="rounded"
                sx={{
                  '& .MuiPaginationItem-root': {
                    color: '#009379',
                    fontWeight: 600,
                  },
                  '& .Mui-selected': {
                    bgcolor: '#009379',
                    color: '#fff',
                  }
                }}
              />
            </Box>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
}

function Th({ children }) {
  return <TableCell sx={{ fontWeight: 700, bgcolor: "#F9FAFB" }}>{children}</TableCell>;
}
function Td({ children }) {
  return <TableCell sx={{ py: 1.5 }}>{children}</TableCell>;
}

function makeFakeRows(total, perPage, page) {
  const start = (page - 1) * perPage + 1;
  const len = Math.min(perPage, Math.max(0, total - start + 1));
  return Array.from({ length: len }, (_, i) => {
    const id = start + i;
    return {
      id,
      studentId: `2025${String(id).padStart(4, "0")}`,
      name: `اسم الطالب ${id}`,
      email: `student${id}@univ.edu`,
    };
  });
}