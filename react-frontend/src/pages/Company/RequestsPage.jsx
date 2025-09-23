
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

// مكونات مساعدة للجدول
function Th({ children }) {
  return <TableCell sx={{ fontWeight: 700, bgcolor: "#F9FAFB", fontFamily: "Cairo" }}>{children}</TableCell>;
}
function Td({ children }) {
  return <TableCell sx={{ py: 1.5, fontFamily: "Cairo" }}>{children}</TableCell>;
}

// دالة لإنشاء بيانات وهمية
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


export default function RequestsPage() {
  React.useEffect(() => {
    document.body.style.background = '#E9F8F6';
    return () => { document.body.style.background = ''; };
  }, []);
  const total = 23;
  const perPage = 5;
  const [page, setPage] = React.useState(1);
  const pageRows = React.useMemo(() => makeFakeRows(total, perPage, page), [total, perPage, page]);
  const pageCount = Math.ceil(total / perPage);

  const [searchAnchor, setSearchAnchor] = React.useState(null);
  const [filterAnchor, setFilterAnchor] = React.useState(null);

  const handleSearchClick = (event) => setSearchAnchor(event.currentTarget);
  const handleFilterClick = (event) => setFilterAnchor(event.currentTarget);
  const closeMenus = () => {
    setSearchAnchor(null);
    setFilterAnchor(null);
  };

  return (
    // الحاوية الرئيسية للمحتوى فقط
  <Box sx={{ width: '100%', maxWidth: 1200, mx: "auto", bgcolor: "#E9F8F6", minHeight: '100vh' }}>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={900} sx={{ color: "#317B74", fontSize: { xs: 28, md: 38 }, textAlign: 'center', fontFamily: "Cairo" }}>
          طلبات التدريب
        </Typography>

  <Card sx={{ borderRadius: 3, bgcolor: "#fff", boxShadow: "0 4px 24px #1C83791A" }}>
          <CardContent>
            <Stack direction="row" justifyContent="center" alignItems="center" spacing={4}>
              <Button 
                variant="contained" 
                onClick={handleSearchClick}
                sx={{ bgcolor: "#1C8379", '&:hover': { bgcolor: "#15645d" }, borderRadius: 2, px: 4, fontWeight: 700, fontFamily: "Cairo" }}
              >
                بحث
              </Button>
              <Box sx={{ width: { xs: 20, sm: 32, md: 40 } }} />
              <Button 
                variant="outlined" 
                onClick={handleFilterClick}
                sx={{ color: "#1C8379", borderColor: "#1C8379", borderRadius: 2, px: 4, fontWeight: 700, fontFamily: "Cairo", '&:hover': { bgcolor: "#e6f7f1", borderColor: "#15645d" } }}
              >
                فلتر
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Menu anchorEl={searchAnchor} open={Boolean(searchAnchor)} onClose={closeMenus}>
          <MenuItem onClick={closeMenus}>الرقم الجامعي</MenuItem>
          <MenuItem onClick={closeMenus}>اسم الطالب</MenuItem>
        </Menu>

        <Menu anchorEl={filterAnchor} open={Boolean(filterAnchor)} onClose={closeMenus}>
          <MenuItem onClick={closeMenus}>عنوان الفرصة 1</MenuItem>
          <MenuItem onClick={closeMenus}>عنوان الفرصة 2</MenuItem>
        </Menu>

  <Card sx={{ borderRadius: 3, bgcolor: "#fff", boxShadow: "0 4px 24px #1C83791A" }}>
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
                    <Td>
                      <Button size="small" variant="outlined" sx={{ color: "#1C8379", borderColor: "#1C8379", borderRadius: 2, px: 2, fontWeight: 600, '&:hover': { bgcolor: "#e6f7f1" } }}>
                        تعديل
                      </Button>
                    </Td>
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
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, val) => setPage(val)}
              color="primary"
              shape="rounded"
              sx={{
                '& .MuiPaginationItem-root': { color: '#1C8379', fontWeight: 600, fontFamily: "Cairo" },
                '& .Mui-selected': { bgcolor: '#1C8379 !important', color: '#fff' }
              }}
            />
          </Box>
        </Card>
      </Stack>
    </Box>
  );
}
