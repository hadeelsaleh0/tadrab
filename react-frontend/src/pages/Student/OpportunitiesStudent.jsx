import React, { useState, useEffect, useMemo } from "react";
import {
  Box, Typography, TextField, MenuItem, Card, CardContent,
  Button, Chip, Pagination, Grid, Avatar, InputAdornment,
  Dialog, DialogTitle, DialogContent, DialogActions
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function calculateDurationInMonths(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
}

function OpportunityCard({ item, onApply, onMore }) {
  const durationInMonths = calculateDurationInMonths(item.start_date, item.end_date);
  const companyInitial = item.company?.user?.name?.[0] || '';

  return (
    <Card sx={{ borderRadius: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.15)" } }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Avatar src={item.company?.image} alt={companyInitial} sx={{ width: 60, height: 60, borderRadius: 2 }}>
            {companyInitial}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontFamily: "Cairo", fontWeight: 700 }}>
              {item.company?.user?.name || "اسم الشركة"}
            </Typography>
            <Typography variant="body2" sx={{ color: "#1C8379", mb: 1 }}>
              {item.company?.field_of_work || "المجال"}
            </Typography>
            <Typography variant="body2" sx={{ color: "#666", mb: 2 }}>
              {item.company?.description || "وصف الشركة"}
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
              <Chip label={`نوع التدريب: ${item.training_type}`} size="small" sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
              <Chip label={`المدة: ${durationInMonths} أشهر`} size="small" sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
            </Box>

            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                variant="contained"
                size="small"
                onClick={() => onApply(item)}
                sx={{ bgcolor: "#1C8379", "&:hover": { bgcolor: "#15645d" }, fontFamily: "Cairo", borderRadius: 2 }}
              >
                تقديم
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onMore(item)}
                sx={{ borderColor: "#1C8379", color: "#1C8379", "&:hover": { bgcolor: "#E9F8F6" }, fontFamily: "Cairo", borderRadius: 2 }}
              >
                عرض المزيد
              </Button>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

function OpportunityModal({ open, onClose, item, onApply }) {
  if (!item) return null;

  const durationInMonths = calculateDurationInMonths(item.start_date, item.end_date);
  const companyInitial = item.company?.user?.name?.[0] || '';

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontFamily: "Cairo", fontWeight: 700 }}>تفاصيل الفرصة</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <Avatar src={item.company?.image} alt={companyInitial} sx={{ width: 80, height: 80, borderRadius: 2 }}>
            {companyInitial}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ color: "#1C8379", fontFamily: "Cairo", fontWeight: 700, mb: 1 }}>
              {item.company?.user?.name || "اسم الشركة"}
            </Typography>
            <Typography variant="body2" sx={{ color: "#1C8379", mb: 1 }}>
              {item.company?.field_of_work || "المجال"}
            </Typography>
            <Typography variant="body1" sx={{ color: "#666", mb: 3 }}>
              {item.company?.description || "وصف الشركة"}
            </Typography>

            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip label={`نوع التدريب: ${item.training_type}`} sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
              <Chip label={`المدة: ${durationInMonths} أشهر`} sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button onClick={onClose} sx={{ fontFamily: "Cairo" }}>إغلاق</Button>
        <Button
          variant="contained"
          onClick={() => onApply(item)}
          sx={{ bgcolor: "#1C8379", "&:hover": { bgcolor: "#15645d" }, fontFamily: "Cairo" }}
        >
          تقديم
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function StudentOpportunityPage() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("الكل");
  const [page, setPage] = useState(1);
  const [opportunities, setOpportunities] = useState([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const itemsPerPage = 4;

  const fetchOpportunities = async () => {
    try {
      const params = new URLSearchParams();
      if (q) params.append('q', q);
      if (type) params.append('type', type);

      const response = await fetch(`http://127.0.0.1:8000/api/student/get-opportunities?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setOpportunities(data);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    }
  };

  useEffect(() => { fetchOpportunities(); }, [q, type]);

  const totalPages = Math.max(1, Math.ceil(opportunities.length / itemsPerPage));
  const paged = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return opportunities.slice(start, start + itemsPerPage);
  }, [opportunities, page]);

  const onApply = async (item) => {
    try {
      const student = JSON.parse(localStorage.getItem('user'));
      if (!student) {
        alert("يرجى تسجيل الدخول أولاً");
        return;
      }

      const payload = {
        opportunityId: item.id,
        studentId: student.id,
      };

      const response = await fetch('http://127.0.0.1:8000/api/student/apply', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'حدث خطأ أثناء التقديم.');
        return;
      }

      alert(`✅ تم إرسال طلبك إلى ${item.company?.user?.name} بخصوص: ${item.title}`);
    } catch (error) {
      console.error('Error applying:', error);
      alert('حدث خطأ أثناء إرسال الطلب.');
    }

    setOpen(false);
  };

  const onMore = (item) => { setSelected(item); setOpen(true); };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ fontFamily: "Cairo", fontWeight: 900, color: "#1C8379", mb: 4 }}>
        فرص التدريب
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <TextField
          placeholder="ابحث عن شركة أو عنوان الفرصة..."
          value={q}
          onChange={(e) => { setPage(1); setQ(e.target.value); }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
          sx={{ flex: 1, "& .MuiOutlinedInput-root": { borderRadius: 3, fontFamily: "Cairo" } }}
        />

        <TextField
          select
          label="نوع التدريب"
          value={type}
          onChange={(e) => { setPage(1); setType(e.target.value); }}
          sx={{ width: 200, "& .MuiOutlinedInput-root": { borderRadius: 3, fontFamily: "Cairo" } }}
        >
          <MenuItem value="الكل">الكل</MenuItem>
          <MenuItem value="وجاهي">وجاهي</MenuItem>
          <MenuItem value="أونلاين">أونلاين</MenuItem>
          <MenuItem value="الاثنان معًا">الاثنان معًا</MenuItem>
        </TextField>
      </Box>

      <Grid container spacing={3}>
        {paged.length ? paged.map(item => (
          <Grid item xs={12} key={item.id}>
            <OpportunityCard item={item} onApply={onApply} onMore={onMore} />
          </Grid>
        )) : (
          <Grid item xs={12}>
            <Typography sx={{ textAlign: "center", py: 8, color: "#666", fontFamily: "Cairo" }}>
              لا توجد نتائج مطابقة
            </Typography>
          </Grid>
        )}
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(e, newPage) => setPage(newPage)}
          color="primary"
          shape="rounded"
          sx={{
            "& .MuiPaginationItem-root": { color: '#1C8379', fontWeight: 600, fontFamily: "Cairo" },
            "& .Mui-selected": { bgcolor: '#1C8379 !important', color: '#fff' }
          }}
        />
      </Box>

      <OpportunityModal open={open} onClose={() => setOpen(false)} item={selected} onApply={onApply} />
    </Box>
  );
}



// import React, { useState, useEffect, useMemo } from "react";
// import {
//   Box, Typography, TextField, MenuItem, Card, CardContent,
//   Button, Chip, Pagination, Grid, Avatar, InputAdornment,
//   Dialog, DialogTitle, DialogContent, DialogActions
// } from "@mui/material";
// import SearchIcon from "@mui/icons-material/Search";

// function calculateDurationInMonths(startDate, endDate) {
//   const start = new Date(startDate);
//   const end = new Date(endDate);
//   return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
// }

// function OpportunityCard({ item, onApply, onMore }) {
//   const durationInMonths = calculateDurationInMonths(item.start_date, item.end_date);
//   const companyInitial = item.company?.user?.name?.[0] || '';

//   return (
//     <Card sx={{ borderRadius: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.15)" } }}>
//       <CardContent sx={{ p: 3 }}>
//         <Box sx={{ display: "flex", gap: 2 }}>
//           <Avatar src={item.company?.image} alt={companyInitial} sx={{ width: 60, height: 60, borderRadius: 2 }}>
//             {companyInitial}
//           </Avatar>
//           <Box sx={{ flex: 1 }}>
//             <Typography variant="h6" sx={{ fontFamily: "Cairo", fontWeight: 700 }}>
//               {item.company?.user?.name || "اسم الشركة"}
//             </Typography>
//             <Typography variant="body2" sx={{ color: "#1C8379", mb: 1 }}>
//               {item.company?.field_of_work || "المجال"}
//             </Typography>
//             <Typography variant="body2" sx={{ color: "#666", mb: 2 }}>
//               {item.company?.description || "وصف الشركة"}
//             </Typography>

//             <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
//               <Chip label={`نوع التدريب: ${item.training_type}`} size="small" sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
//               <Chip label={`المدة: ${durationInMonths} أشهر`} size="small" sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
//             </Box>

//             <Box sx={{ display: "flex", gap: 1 }}>
//               <Button
//                 variant="contained"
//                 size="small"
//                 onClick={() => onApply(item)}
//                 sx={{ bgcolor: "#1C8379", "&:hover": { bgcolor: "#15645d" }, fontFamily: "Cairo", borderRadius: 2 }}
//               >
//                 تقديم
//               </Button>
//               <Button
//                 variant="outlined"
//                 size="small"
//                 onClick={() => onMore(item)}
//                 sx={{ borderColor: "#1C8379", color: "#1C8379", "&:hover": { bgcolor: "#E9F8F6" }, fontFamily: "Cairo", borderRadius: 2 }}
//               >
//                 عرض المزيد
//               </Button>
//             </Box>
//           </Box>
//         </Box>
//       </CardContent>
//     </Card>
//   );
// }

// function OpportunityModal({ open, onClose, item, onApply }) {
//   if (!item) return null;

//   const durationInMonths = calculateDurationInMonths(item.start_date, item.end_date);
//   const companyInitial = item.company?.user?.name?.[0] || '';

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//       <DialogTitle sx={{ fontFamily: "Cairo", fontWeight: 700 }}>تفاصيل الفرصة</DialogTitle>
//       <DialogContent>
//         <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
//           <Avatar src={item.company?.image} alt={companyInitial} sx={{ width: 80, height: 80, borderRadius: 2 }}>
//             {companyInitial}
//           </Avatar>
//           <Box sx={{ flex: 1 }}>
//             <Typography variant="h5" sx={{ color: "#1C8379", fontFamily: "Cairo", fontWeight: 700, mb: 1 }}>
//               {item.company?.user?.name || "اسم الشركة"}
//             </Typography>
//             <Typography variant="body2" sx={{ color: "#1C8379", mb: 1 }}>
//               {item.company?.field_of_work || "المجال"}
//             </Typography>
//             <Typography variant="body1" sx={{ color: "#666", mb: 3 }}>
//               {item.company?.description || "وصف الشركة"}
//             </Typography>

//             <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
//               <Chip label={`نوع التدريب: ${item.training_type}`} sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
//               <Chip label={`المدة: ${durationInMonths} أشهر`} sx={{ bgcolor: "#E9F8F6", color: "#1C8379", fontFamily: "Cairo" }} />
//             </Box>
//           </Box>
//         </Box>
//       </DialogContent>
//       <DialogActions sx={{ p: 3, pt: 0 }}>
//         <Button onClick={onClose} sx={{ fontFamily: "Cairo" }}>إغلاق</Button>
//         <Button
//           variant="contained"
//           onClick={() => onApply(item)}
//           sx={{ bgcolor: "#1C8379", "&:hover": { bgcolor: "#15645d" }, fontFamily: "Cairo" }}
//         >
//           تقديم
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// }

// export default function StudentOpportunityPage() {
//   const [q, setQ] = useState("");
//   const [type, setType] = useState("الكل");
//   const [page, setPage] = useState(1);
//   const [opportunities, setOpportunities] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [selected, setSelected] = useState(null);
//   const itemsPerPage = 4;

//   const fetchOpportunities = async () => {
//     try {
//       const response = await fetch('http://127.0.0.1:8000/api/student/opportunities', {
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Accept': 'application/json',
//           'Content-Type': 'application/json'
//         }
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//       const data = await response.json();
//       setOpportunities(data);
//     } catch (error) {
//       console.error('Error fetching opportunities:', error);
//     }
//   };

//   useEffect(() => { fetchOpportunities(); }, [q, type]);

//   const totalPages = Math.max(1, Math.ceil(opportunities.length / itemsPerPage));
//   const paged = useMemo(() => {
//     const start = (page - 1) * itemsPerPage;
//     return opportunities.slice(start, start + itemsPerPage);
//   }, [opportunities, page]);

//   const onApply = async (item) => {
//     try {
//       const response = await fetch('http://127.0.0.1:8000/api/student/apply', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Accept': 'application/json',
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           opportunityId: item.id,
//           studentId: localStorage.getItem('user_id'),
//         })
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         alert(data.message || 'حدث خطأ أثناء التقديم.');
//         return;
//       }

//       alert(`✅ تم إرسال طلبك إلى ${item.company?.user?.name} بخصوص: ${item.title}`);
//     } catch (error) {
//       console.error('Error applying:', error);
//       alert('حدث خطأ أثناء إرسال الطلب.');
//     }
//     setOpen(false);
//   };

//   const onMore = (item) => { setSelected(item); setOpen(true); };

//   return (
//     <Box sx={{ p: 3 }}>
//       <Typography variant="h4" sx={{ fontFamily: "Cairo", fontWeight: 900, color: "#1C8379", mb: 4 }}>
//         فرص التدريب
//       </Typography>

//       <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
//         <TextField
//           placeholder="ابحث عن شركة أو عنوان الفرصة..."
//           value={q}
//           onChange={(e) => { setPage(1); setQ(e.target.value); }}
//           InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
//           sx={{ flex: 1, "& .MuiOutlinedInput-root": { borderRadius: 3, fontFamily: "Cairo" } }}
//         />

//         <TextField
//           select
//           label="نوع التدريب"
//           value={type}
//           onChange={(e) => { setPage(1); setType(e.target.value); }}
//           sx={{ width: 200, "& .MuiOutlinedInput-root": { borderRadius: 3, fontFamily: "Cairo" } }}
//         >
//           <MenuItem value="الكل">الكل</MenuItem>
//           <MenuItem value="وجاهي">وجاهي</MenuItem>
//           <MenuItem value="أونلاين">أونلاين</MenuItem>
//           <MenuItem value="الاثنان معًا">الاثنان معًا</MenuItem>
//         </TextField>
//       </Box>

//       <Grid container spacing={3}>
//         {paged.length ? paged.map(item => (
//           <Grid item xs={12} key={item.id}>
//             <OpportunityCard item={item} onApply={onApply} onMore={onMore} />
//           </Grid>
//         )) : (
//           <Grid item xs={12}>
//             <Typography sx={{ textAlign: "center", py: 8, color: "#666", fontFamily: "Cairo" }}>
//               لا توجد نتائج مطابقة
//             </Typography>
//           </Grid>
//         )}
//       </Grid>

//       <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
//         <Pagination
//           count={totalPages}
//           page={page}
//           onChange={(e, newPage) => setPage(newPage)}
//           color="primary"
//           shape="rounded"
//           sx={{
//             "& .MuiPaginationItem-root": { color: '#1C8379', fontWeight: 600, fontFamily: "Cairo" },
//             "& .Mui-selected": { bgcolor: '#1C8379 !important', color: '#fff' }
//           }}
//         />
//       </Box>

//       <OpportunityModal open={open} onClose={() => setOpen(false)} item={selected} onApply={onApply} />
//     </Box>
//   );
// }
