import * as React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Pagination from "@mui/material/Pagination"; 
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";


export default function OpportunitiesPage() {
 
  const perPage = 5;
  const total = 20; 
  const [page, setPage] = React.useState(1);
  const pageCount = Math.ceil(total / perPage);
  const indices = Array.from({ length: total }, (_, i) => i);
  const toShow = indices.slice((page - 1) * perPage, page * perPage);

  return (
    <Box dir="rtl" sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", p: 2, fontFamily: 'Cairo, system-ui, sans-serif' }}>
      {/* رأس الصفحة */}
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>فرصة تدريب</Typography>
      </Stack>

      {/* الهيكل العام */}
      <Grid container spacing={2}>
        {/* السايدبار (يمين) */}
        <Grid item xs={12} md={3} lg={2}>
          <Sidebar />
        </Grid>

        {/* المحتوى (يسار) */}
        <Grid item xs={12} md={9} lg={10}>
          <Stack spacing={1.5}>
            {toShow.map((i) => (
              <OpportunityCard key={i} />
            ))}

            {/* التعداد أسفل الصفحة  */}
            <Box sx={{ display:'flex', justifyContent:'center', py: 1 }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_, val)=>setPage(val)}
                siblingCount={0}
                boundaryCount={1}
                color="primary"
                shape="rounded"
              />
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

function Sidebar() {
  return (
    <Card sx={{ position: { md: 'sticky' }, top: { md: 16 }, borderRadius: 3 }}>
      <CardContent>
        <Stack spacing={1.5} alignItems="flex-start">
          <Avatar sx={{ width: 56, height: 56, bgcolor: "#E5E7EB" }} />
          <Typography variant="body2" color="text.secondary">welcome company name</Typography>
          <List sx={{ width: '100%' }}>
            <NavItem label="فرص" active />
            <NavItem label="طلبات" />
            <NavItem label="متدربين" />
            <NavItem label="المتميزين" />
            <NavItem label="حسابي" />
            <Divider sx={{ my: 1 }} />
            <NavItem label="logout" />
          </List>
        </Stack>
      </CardContent>
    </Card>
  );
}

function NavItem({ label, active }) {
  return (
    <ListItemButton sx={{
      borderRadius: 2,
      border: active ? '1px solid #E5E7EB' : '1px solid transparent',
      bgcolor: active ? '#F2F4F7' : 'transparent',
      mb: 0.5,
    }}>
      <Typography fontSize={14}>{label}</Typography>
    </ListItemButton>
  );
}

function OpportunityCard() {
  const [statusOpen, setStatusOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Avatar sx={{ width: 40, height: 40, bgcolor: "#E5E7EB" }} />

          {/* العنوان + الوصف */}
          <Box sx={{ flex: 1 }}>
            <Box sx={{ width: 220, height: 14, borderRadius: 1, bgcolor: '#E5E7EB', mb: 1 }} />
            <Box sx={{ width: { xs: '70%', sm: 360 }, height: 10, borderRadius: 1, bgcolor: '#EEF2F7' }} />
          </Box>

          {/* حالة + زر تفاصيل */}
          <Stack alignItems="center" sx={{ minWidth: 160 }} spacing={0.5}>
            <Typography variant="caption" color="text.secondary">الحالة</Typography>
            <StatusSwitch checked={statusOpen} onChange={(v)=>setStatusOpen(v)} />
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              {statusOpen ? 'مفتوحة' : 'مغلقة'}
            </Typography>
            <Button size="small" variant="outlined" onClick={()=>setDetailsOpen(true)}>تفاصيل</Button>
          </Stack>
        </Stack>
      </CardContent>

      {/* نافذة التفاصيل */}
      <Dialog open={detailsOpen} onClose={()=>setDetailsOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 700, textAlign:'center' }}>عنوان الفرصة</DialogTitle>
        <DialogContent>
          {/* مربع وصف مرتب ليدخله الباك لاحقاً */}
          <Box sx={{
            border:'1px solid #E5E7EB',
            borderRadius: 2,
            p: 2,
            minHeight: 120,
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            textAlign:'center',
            bgcolor:'#FAFAFA',
            mb: 2
          }}>
            <Typography color="text.secondary">وصف دقيق للفرصة</Typography>
          </Box>

          {/* الأزرار الأربعة: بداية، نهاية، نوعها، عدد */}
          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 1 }}>
            <Button variant="outlined" size="small">بداية</Button>
            <Button variant="outlined" size="small">نهاية</Button>
            <Button variant="outlined" size="small">نوعها</Button>
            <Button variant="outlined" size="small">عدد</Button>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ justifyContent:'center', pb: 2 }}>
          <Button variant="contained">تعديل</Button>
          <Button onClick={()=>setDetailsOpen(false)}>إغلاق</Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}

function StatusSwitch({ checked, onChange }) {
  return (
    <FormControlLabel
      label=""
      control={
        <Switch
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          color={checked ? 'success' : 'error'}
        />
      }
    />
  );
}
