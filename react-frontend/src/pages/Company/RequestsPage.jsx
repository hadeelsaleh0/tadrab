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
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

function Th({ children }) {
  return <TableCell sx={{ fontWeight: 700, bgcolor: "#F9FAFB", fontFamily: "Cairo" }}>{children}</TableCell>;
}
function Td({ children }) {
  return <TableCell sx={{ py: 1.5, fontFamily: "Cairo" }}>{children}</TableCell>;
}

export default function RequestsPage() {
  const perPage = 10;
  const [page, setPage] = React.useState(1);
  const [requests, setRequests] = React.useState([]);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  // Snackbar state
  const [notification, setNotification] = React.useState({
    open: false,
    message: "",
    severity: "info"
  });

  // جلب الطلبات
  const fetchRequests = React.useCallback(() => {
    setLoading(true);
    fetch("http://localhost:8000/api/requests", {
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("token"),
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
    })
      .then(res => res.json())
      .then(data => setRequests(data))
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  function handleStatus(id, status) {
    const apiStatus = status.toLowerCase();
    setLoading(true);
    fetch(`http://localhost:8000/api/requests/${id}/status`, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("token"),
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ status: apiStatus }),
    })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) {
          setNotification({
            open: true,
            message: data.error || "خطأ في تعديل الحالة",
            severity: "error"
          });
          throw new Error(data.error || "خطأ في تعديل الحالة");
        }
        fetchRequests();
        setNotification({
          open: true,
          message: "تم تعديل الحالة بنجاح",
          severity: "success"
        });
      })
      .catch(err => {
        setNotification({
          open: true,
          message: err.message || "حدث خطأ غير متوقع",
          severity: "error"
        });
      })
      .finally(() => setLoading(false));
  }

  const filtered = requests.filter(row =>
    (filter === "" || row.opportunityTitle === filter) &&
    (
      search === "" ||
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.studentId.toString().includes(search)
    )
  );

  const pageCount = Math.ceil(filtered.length / perPage);
  const pageRows = filtered.slice((page - 1) * perPage, page * perPage);
  const opportunityTitles = [...new Set(requests.map(r => r.opportunityTitle))];

  return (
    <Box sx={{ width: '100%', maxWidth: 1200, mx: "auto", position: "relative" }}>
      <Stack spacing={3}>
        <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ fontSize: { xs: 28, md: 38 }, textAlign: 'center', fontFamily: "Cairo" }}>
          طلبات التدريب
        </Typography>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mb: 1, alignItems: "center", justifyContent: 'flex-start' }}>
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
            <option value="" style={{ color: "#317B74", background: "#fff" }}>كل الطلبات</option>
            {opportunityTitles.map((title, idx) => (
              <option key={idx} value={title} style={{ color: "#317B74", background: "#fff" }}>
                {title}
              </option>
            ))}
          </select>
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
        <Card sx={{ borderRadius: 3, boxShadow: "0 4px 24px #1C83791A", position: "relative" }}>
          {/* محتويات الجدول تظهر دائماً */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <Th>عنوان الفرصة</Th>
                  <Th>اسم الطالب</Th>
                  <Th>التخصص</Th>
                  <Th>الإيميل</Th>
                  <Th>الرقم الجامعي</Th>
                  <Th>الحالة</Th>
                  <Th>تعديل الحالة</Th>
                </TableRow>
              </TableHead>
              <TableBody>
                {pageRows.map((row) => (
                  <TableRow key={row.id}>
                    <Td>{row.opportunityTitle}</Td>
                    <Td>{row.name}</Td>
                    <Td>{row.college}</Td>
                    <Td>{row.email}</Td>
                    <Td>{row.studentId}</Td>
                    <Td>
                      {row.status === "Pending" ? (
                        <>
                          <Button
                            size="small"
                            color="success"
                            variant="outlined"
                            sx={{ mx: 0.5, fontWeight: "bold" }}
                            onClick={() => handleStatus(row.id, "accepted")}
                            disabled={loading}
                          >
                            مقبول
                          </Button>
                          <Button
                            size="small"
                            color="error"
                            variant="outlined"
                            sx={{ mx: 0.5, fontWeight: "bold" }}
                            onClick={() => handleStatus(row.id, "rejected")}
                            disabled={loading}
                          >
                            مرفوض
                          </Button>
                        </>
                      ) : row.status === "Accepted" ? (
                        <span style={{ color: "#388e3c", fontWeight: "bold" }}>مقبول</span>
                      ) : row.status === "Rejected" ? (
                        <span style={{ color: "#d32f2f", fontWeight: "bold" }}>مرفوض</span>
                      ) : null}
                    </Td>
                    <Td>
                      <Button
                        size="small"
                        color="success"
                        variant="contained"
                        sx={{
                          fontWeight: "bold",
                          borderRadius: "12px",
                          minWidth: "90px",
                          backgroundColor: "#287871",
                          "&:hover": { backgroundColor: "#20635c" }
                        }}
                        disabled={row.status === "Pending" || loading}
                        onClick={() => {
                          if (
                            row.status === "Accepted" ||
                            row.status === "Rejected"
                          ) {
                            handleStatus(row.id, "pending");
                          }
                        }}
                      >
                        تعديل الحالة
                      </Button>
                    </Td>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
            <Pagination count={pageCount} page={page} onChange={(_, val) => setPage(val)} color="primary" shape="rounded" sx={{ '& .MuiPaginationItem-root': { color: '#1C8379', fontWeight: 600, fontFamily: "Cairo" }, '& .Mui-selected': { bgcolor: '#1C8379 !important', color: '#fff' } }} />
          </Box>
          {/* مؤشر التحميل يظهر فوق الجدول فقط عند التحميل */}
          {loading && (
            <Box sx={{
              position: "absolute",
              top: 0, left: 0, right: 0, bottom: 0,
              bgcolor: "rgba(255,255,255,0.7)",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Typography sx={{ fontFamily: "Cairo", fontWeight: "bold", color: "#317B74", fontSize: 22 }}>
                جاري التحميل...
              </Typography>
            </Box>
          )}
        </Card>
      </Stack>
      {/* Snackbar للإشعارات */}
      <Snackbar
        open={notification.open}
        autoHideDuration={4000}
        onClose={() => setNotification({ ...notification, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity={notification.severity} sx={{ fontFamily: "Cairo", fontWeight: "bold" }}>
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
