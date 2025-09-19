import * as React from "react";
import { useState, useEffect } from "react";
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
import TextField from "@mui/material/TextField";
import DialogContentText from "@mui/material/DialogContentText";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import MenuIcon from "@mui/icons-material/Menu";
import useMediaQuery from "@mui/material/useMediaQuery";
import Drawer from "@mui/material/Drawer";


export default function OpportunitiesPage() {
  const perPage = 5;
  const total = 20;
  const [page, setPage] = React.useState(1);

  // مصفوفة فرص مع حالة كل فرصة
  const [opportunities, setOpportunities] = React.useState(
    Array.from({ length: total }, (_, i) => ({
      id: i + 1,
      title: `عنوان الفرصة ${i + 1}`,
      description: "وصف مختصر للفرصة التدريبية يظهر هنا ويمكن تعديله حسب الداتا.",
      statusOpen: true, // هنا التغيير: كل الفرص مفتوحة افتراضياً
    }))
  );

  useEffect(() => {
    fetch("/api/opportunities")
      .then(res => res.json())
      .then(data => setOpportunities(data));
  }, []);

  const pageCount = Math.ceil(opportunities.length / perPage);
  const toShow = opportunities.slice((page - 1) * perPage, page * perPage);

  // دالة تغيير حالة السويتش
  const handleToggleStatus = (id, newStatus) => {
    setOpportunities((prev) =>
      prev.map((op) =>
        op.id === id ? { ...op, statusOpen: newStatus } : op
      )
    );
  };

  // حالة عرض نافذة إضافة فرصة
  const [openAdd, setOpenAdd] = useState(false);

  // بيانات النموذج
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    type: "",
    traineesCount: "",
  });

  // أنواع التدريب (مثال)
  const trainingTypes = [
    { value: "حضوري", label: "حضوري" },
    { value: "عن بعد", label: "عن بعد" },
    { value: "مختلط", label: "مختلط" },
  ];

  // دالة إضافة فرصة جديدة
  const handleAddOpportunity = () => {
    if (!form.title || !form.description || !form.startDate || !form.endDate || !form.type || !form.traineesCount) return;
    setOpportunities(prev => [
      {
        id: prev.length + 1,
        title: form.title,
        description: form.description,
        statusOpen: true,
        startDate: form.startDate,
        endDate: form.endDate,
        type: form.type,
        traineesCount: form.traineesCount,
      },
      ...prev,
    ]);
    setForm({
      title: "",
      description: "",
      startDate: "",
      endDate: "",
      type: "",
      traineesCount: "",
    });
    setOpenAdd(false);
  };

  // نافذة تعديل فرصة
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    id: "",
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    type: "",
    traineesCount: "",
    statusOpen: true,
  });

  // فتح نافذة التفاصيل مع تعبئة البيانات
  const handleOpenEdit = (op) => {
    setEditForm({
      id: op.id,
      title: op.title,
      description: op.description,
      startDate: op.startDate || "",
      endDate: op.endDate || "",
      type: op.type || "",
      traineesCount: op.traineesCount || "",
      statusOpen: op.statusOpen,
    });
    setEditOpen(true);
  };

  // حفظ التغييرات
  const handleSaveEdit = () => {
    setOpportunities((prev) =>
      prev.map((op) =>
        op.id === editForm.id ? { ...op, ...editForm } : op
      )
    );
    setEditOpen(false);
  };

  const isMobile = useMediaQuery("(max-width:1658px)");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
        py: 4,
        px: { xs: 0.5, md: 2 },
        fontFamily: "Cairo, system-ui, sans-serif",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: { xs: 0.5, md: 4 },
      }}
    >
      {/* زر الهامبرغر في الشاشات الصغيرة */}
      {isMobile && (
        <IconButton
          sx={{
            position: "fixed",
            top: 24,
            right: 24,
            zIndex: 1300,
            bgcolor: "#317B74",
            color: "#fff",
            "&:hover": { bgcolor: "#245e5a" },
          }}
          onClick={() => setSidebarOpen(true)}
        >
          <MenuIcon fontSize="large" />
        </IconButton>
      )}

      {/* السايدبار في الشاشات الكبيرة فقط */}
      {!isMobile && (
        <Box
          sx={{
            flex: "0 0 220px",
            maxWidth: 240,
            minWidth: 180,
            mr: 0,
            position: "sticky",
            top: 32,
            height: "fit-content",
          }}
        >
          <Sidebar />
        </Box>
      )}

      {/* Drawer للسايدبار في الشاشات الصغيرة */}
      <Drawer
        anchor="right"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            bgcolor: "#fff",
            borderRadius: 0,
            boxShadow: 3,
          },
        }}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </Drawer>

      {/* المحتوى الرئيسي */}
      <Box
        sx={{
          flex: "1 1 0",
          maxWidth: 1250,
          minWidth: { xs: "100%", md: "0" },
          mx: "auto",
        }}
      >
        {/* العنوان والزر */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
            mt: 0,
            position: "relative",
            px: { xs: 1, md: 3 },
          }}
        >
          <Typography
            variant="h4"
            fontWeight={900}
            color="#317B74"
            sx={{
              textAlign: "center",
              fontFamily: "Cairo",
              letterSpacing: "1px",
              flex: 1,
              fontSize: {
                xs: "20px",
                sm: "24px",
                md: "32px",
                lg: "40px",
              },
              "@media (max-width:350px)": {
                fontSize: "15px",
              },
              transition: "font-size 0.2s",
              textShadow: "0 2px 8px #0001",
            }}
          >
            فرص التدريب
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              borderRadius: 3,
              fontWeight: 900,
              px: { xs: 2, sm: 4 },
              fontSize: { xs: "13px", sm: "15px", md: "17px" },
              minWidth: { xs: "100px", sm: "140px" },
              height: { xs: "36px", sm: "44px", md: "52px" },
              bgcolor: "#1C8379",
              color: "#fff",
              boxShadow: "0 2px 8px #1C837933",
              "&:hover": { bgcolor: "#15645d" },
              transition: "font-size 0.2s, height 0.2s, min-width 0.2s",
            }}
            onClick={() => setOpenAdd(true)}
          >
            إنشاء فرصة تدريب
          </Button>
        </Box>

        {/* كاردات الفرص */}
        <Stack spacing={3}>
          {toShow.map((op) => (
            <OpportunityCard
              key={op.id}
              title={op.title}
              description={op.description}
              statusOpen={op.statusOpen}
              onToggleStatus={(newStatus) => handleToggleStatus(op.id, newStatus)}
              onDetails={() => handleOpenEdit(op)}
            />
          ))}
          {/* تنسيق عداد الصفحات */}
          <Box sx={{
            display: "flex",
            justifyContent: "center", // وسط الصفحة
            alignItems: "center",
            py: 2,
            bgcolor: "#fff",
            borderRadius: 3,
            boxShadow: "0 2px 8px #0001",
            mx: "auto",
            width: { xs: "100%", sm: "fit-content" },
          }}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, val) => setPage(val)}
              siblingCount={1}
              boundaryCount={1}
              color="primary"
              shape="rounded"
              sx={{
                "& .MuiPaginationItem-root": {
                  fontFamily: "Cairo",
                  fontWeight: 700,
                  fontSize: { xs: "15px", md: "18px" },
                  color: "#317B74",
                  "&.Mui-selected": {
                    bgcolor: "#1C8379",
                    color: "#fff",
                  },
                },
              }}
            />
          </Box>
        </Stack>

        {/* نافذة إضافة فرصة */}
        <Dialog open={openAdd} onClose={() => setOpenAdd(false)} maxWidth="sm" fullWidth>
          <DialogTitle
            sx={{
              fontFamily: "Cairo",
              fontWeight: 800,
              textAlign: "center",
              fontSize: 26,
              letterSpacing: "1px",
              mb: 1,
            }}
          >
            إنشاء فرصة تدريب جديدة
          </DialogTitle>
          <DialogContent>
            <DialogContentText
              sx={{
                mb: 3,
                fontFamily: "Cairo",
                textAlign: "center",
                fontSize: 16,
                color: "#317B74",
                fontWeight: 600,
              }}
            >
              يرجى تعبئة بيانات الفرصة التدريبية:
            </DialogContentText>
            <Stack spacing={2}>
              <TextField
                label="عنوان الفرصة"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                fullWidth
                required
                inputProps={{ dir: "rtl" }}
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2 }}
              />
              <TextField
                label="وصف الفرصة"
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                fullWidth
                multiline
                rows={3}
                required
                inputProps={{ dir: "rtl" }}
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2 }}
              />
              <Stack direction="row-reverse" gap={2} sx={{ width: "100%" }}>
                <TextField
                  label="تاريخ البداية"
                  type="date"
                  value={form.startDate}
                  onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                  InputLabelProps={{ shrink: true }}
                  required
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                />
                <TextField
                  label="تاريخ النهاية"
                  type="date"
                  value={form.endDate}
                  onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
                  InputLabelProps={{ shrink: true }}
                  required
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                />
              </Stack>

              <Stack direction="row-reverse" gap={2} sx={{ width: "100%", mt: 2 }}>
                <TextField
                  label="نوع التدريب"
                  select
                  value={form.type}
                  onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                  required
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                >
                  {trainingTypes.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="عدد المتدربين المطلوب"
                  type="number"
                  value={form.traineesCount}
                  onChange={e => setForm(f => ({ ...f, traineesCount: e.target.value }))}
                  required
                  inputProps={{ min: 1 }}
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ justifyContent: "center", pb: 2, gap: 2 }}>
            <Button onClick={() => setOpenAdd(false)} sx={{ fontFamily: "Cairo", fontWeight: 700, color: "#317B74" }}>
              إلغاء
            </Button>
            <Button
              onClick={handleAddOpportunity}
              variant="contained"
              sx={{
                bgcolor: "#317B74",
                fontFamily: "Cairo",
                fontWeight: 700,
                px: 4,
                borderRadius: 2,
                fontSize: 16,
              }}
            >
              إضافة الفرصة
            </Button>
          </DialogActions>
        </Dialog>

        {/* نافذة تعديل فرصة */}
        <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle
            sx={{
              fontFamily: "Cairo",
              fontWeight: 800,
              textAlign: "center",
              fontSize: 26,
              letterSpacing: "1px",
              mb: 1,
            }}
          >
            تفاصيل الفرصة التدريبية
          </DialogTitle>
          <DialogContent>
            <DialogContentText
              sx={{
                mb: 3,
                fontFamily: "Cairo",
                textAlign: "center",
                fontSize: 16,
                color: "#317B74",
                fontWeight: 600,
              }}
            >
              يمكنك تعديل بيانات الفرصة وحفظ التغييرات.
            </DialogContentText>
            <Stack spacing={2}>
              <TextField
                label="عنوان الفرصة"
                value={editForm.title}
                onChange={e => setEditForm(f => ({ ...f, title: e.target.value }))}
                fullWidth
                required
                inputProps={{ dir: "rtl" }}
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2 }}
              />
              <TextField
                label="وصف الفرصة"
                value={editForm.description}
                onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))}
                fullWidth
                multiline
                rows={3}
                required
                inputProps={{ dir: "rtl" }}
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2 }}
              />
              <Stack direction="row-reverse" gap={2} sx={{ width: "100%" }}>
                <TextField
                  label="تاريخ البداية"
                  type="date"
                  value={editForm.startDate}
                  onChange={e => setEditForm(f => ({ ...f, startDate: e.target.value }))}
                  InputLabelProps={{ shrink: true }}
                  required
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                />
                <TextField
                  label="تاريخ النهاية"
                  type="date"
                  value={editForm.endDate}
                  onChange={e => setEditForm(f => ({ ...f, endDate: e.target.value }))}
                  InputLabelProps={{ shrink: true }}
                  required
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                />
              </Stack>
              <Stack direction="row-reverse" gap={2} sx={{ width: "100%", mt: 2 }}>
                <TextField
                  label="نوع التدريب"
                  select
                  value={editForm.type}
                  onChange={e => setEditForm(f => ({ ...f, type: e.target.value }))}
                  required
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                >
                  {trainingTypes.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="عدد المتدربين المطلوب"
                  type="number"
                  value={editForm.traineesCount}
                  onChange={e => setEditForm(f => ({ ...f, traineesCount: e.target.value }))}
                  required
                  inputProps={{ min: 1 }}
                  sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
                />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ justifyContent: "center", pb: 2, gap: 2 }}>
            <Button onClick={() => setEditOpen(false)} sx={{ fontFamily: "Cairo", fontWeight: 700, color: "#317B74" }}>
              إلغاء
            </Button>
            <Button
              onClick={handleSaveEdit}
              variant="contained"
              sx={{
                bgcolor: "#317B74",
                fontFamily: "Cairo",
                fontWeight: 700,
                px: 4,
                borderRadius: 2,
                fontSize: 16,
              }}
            >
              حفظ التغييرات
            </Button>
          </DialogActions>
        </Dialog>
      </Box>

      {/* نافذة إضافة فرصة */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} maxWidth="sm" fullWidth>
        <DialogTitle
          sx={{
            fontFamily: "Cairo",
            fontWeight: 800,
            textAlign: "center",
            fontSize: 26,
            letterSpacing: "1px",
            mb: 1,
          }}
        >
          إنشاء فرصة تدريب جديدة
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            sx={{
              mb: 3,
              fontFamily: "Cairo",
              textAlign: "center",
              fontSize: 16,
              color: "#317B74",
              fontWeight: 600,
            }}
          >
            يرجى تعبئة بيانات الفرصة التدريبية:
          </DialogContentText>
          <Stack spacing={2}>
            <TextField
              label="عنوان الفرصة"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              fullWidth
              required
              inputProps={{ dir: "rtl" }}
              sx={{ bgcolor: "#F8FAFC", borderRadius: 2 }}
            />
            <TextField
              label="وصف الفرصة"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              fullWidth
              multiline
              rows={3}
              required
              inputProps={{ dir: "rtl" }}
              sx={{ bgcolor: "#F8FAFC", borderRadius: 2 }}
            />
            <Stack direction="row-reverse" gap={2} sx={{ width: "100%" }}>
              <TextField
                label="تاريخ البداية"
                type="date"
                value={form.startDate}
                onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
              />
              <TextField
                label="تاريخ النهاية"
                type="date"
                value={form.endDate}
                onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
              />
            </Stack>

            <Stack direction="row-reverse" gap={2} sx={{ width: "100%", mt: 2 }}>
              <TextField
                label="نوع التدريب"
                select
                value={form.type}
                onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
              >
                {trainingTypes.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="عدد المتدربين المطلوب"
                type="number"
                value={form.traineesCount}
                onChange={e => setForm(f => ({ ...f, traineesCount: e.target.value }))}
                required
                inputProps={{ min: 1 }}
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1, minWidth: 0 }}
              />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 2, gap: 2 }}>
          <Button onClick={() => setOpenAdd(false)} sx={{ fontFamily: "Cairo", fontWeight: 700, color: "#317B74" }}>
            إلغاء
          </Button>
          <Button
            onClick={handleAddOpportunity}
            variant="contained"
            sx={{
              bgcolor: "#317B74",
              fontFamily: "Cairo",
              fontWeight: 700,
              px: 4,
              borderRadius: 2,
              fontSize: 16,
            }}
          >
            إضافة الفرصة
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

function Sidebar({ onClose }) {
  const isMobile = useMediaQuery("(max-width:900px)");
  return (
    <Card sx={{
      borderRadius: 4,
      position: isMobile ? "relative" : "fixed",
      top: isMobile ? undefined : 0,
      right: isMobile ? undefined : 0,
      height: isMobile ? "100%" : "100vh",
      width: isMobile ? "100%" : 320,
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "center",
      boxSizing: "border-box",
      py: 4,
      px: 0,
      m: 0,
      zIndex: 1200,
      bgcolor: "#F8FAFC",
      boxShadow: "0 4px 24px #1C837933",
    }}>
      {isMobile && (
        <IconButton
          sx={{ position: "absolute", top: 12, left: 12 }}
          onClick={onClose}
        >
          <MenuIcon />
        </IconButton>
      )}
      <CardContent sx={{ width: "100%", p: 0 }}>
        <Stack spacing={2} alignItems="center" sx={{ width: "100%" }}>
          <Avatar sx={{
            width: 70,
            height: 70,
            bgcolor: "#E5E7EB",
            mx: "auto",
            boxShadow: "0 2px 8px #317B7444",
          }} />
          <Typography
            variant="body1"
            color="#317B74"
            sx={{
              textAlign: "center",
              width: "100%",
              fontFamily: "Cairo",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "1px",
            }}
          >
            welcome company name
          </Typography>
          <List sx={{ width: '100%', mt: 2 }}>
            <NavItem label="فرص" active />
            <NavItem label="طلبات" />
            <NavItem label="متدربين" />
            <NavItem label="المتميزين" />
            <NavItem label="حسابي" />
            <Divider sx={{ my: 1 }} />
          </List>
          <Box sx={{ width: "100%", mt: 4, display: "flex", justifyContent: "center" }}>
            <Button
              variant="contained"
              sx={{
                borderRadius: 3,
                fontWeight: 900,
                width: "80%",
                fontFamily: "Cairo",
                fontSize: 18,
                bgcolor: "#317B74", // لون الموقع بدل الأحمر
                boxShadow: "0 2px 8px #317B7444",
                py: 1.5,
                letterSpacing: "1px",
                color: "#fff",
                "&:hover": { bgcolor: "#245e5a" },
              }}
              onClick={() => {/* دالة تسجيل الخروج */}}
            >
              تسجيل الخروج
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

function NavItem({ label, active }) {
  return (
    <ListItemButton sx={{
      borderRadius: 2,
      border: active ? '2px solid #1C8379' : '2px solid transparent',
      bgcolor: active ? '#E5F6F3' : 'transparent',
      mb: 0.5,
      transition: "all 0.2s",
      fontFamily: "Cairo",
      "&:hover": {
        bgcolor: "#F2F4F7",
        border: '2px solid #1C8379',
      }
    }}>
      <Typography fontSize={16} fontWeight={active ? 700 : 500} color={active ? "#1C8379" : "#434E58"} sx={{ fontFamily: "Cairo" }}>
        {label}
      </Typography>
    </ListItemButton>
  );
}

// كارد الفرصة بتنسيق مبهر
function OpportunityCard({ title, description, statusOpen, onToggleStatus, onDetails }) {
  const isMobile = useMediaQuery("(max-width:700px)");

  return (
    <Card sx={{
      borderRadius: "20px",
      boxShadow: "0 4px 24px #1C837933",
      mb: 3,
      bgcolor: "#fff",
      p: isMobile ? 2 : 3,
      fontFamily: "Cairo, sans-serif",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      transition: "box-shadow 0.2s",
      "&:hover": { boxShadow: "0 8px 32px #1C837955" },
    }}>
      <Stack direction="row" alignItems="center" sx={{ mb: 1 }}>
        <Avatar sx={{
          width: isMobile ? 48 : 64,
          height: isMobile ? 48 : 64,
          bgcolor: "#E5E7EB",
          boxShadow: "0 2px 8px #317B7444",
        }} />
        <Box sx={{ flex: 1, px: { xs: 2, md: 4 } }}>
          <Typography
            fontWeight={900}
            color="#317B74"
            sx={{
              fontFamily: "Cairo, sans-serif",
              mb: 0.5,
              textShadow: "0 2px 8px #0001",
              fontSize: {
                xs: "15px",
                sm: "17px",
                md: "22px",
                lg: "26px",
              },
              "@media (max-width:400px)": {
                fontSize: "13px",
              },
            }}
          >
            {title}
          </Typography>
          <Typography
            color="#434E58"
            sx={{
              fontFamily: "Cairo, sans-serif",
              mt: 1,
              opacity: 0.9,
              fontSize: {
                xs: "12px",
                sm: "13px",
                md: "15px",
                lg: "16px",
              },
              "@media (max-width:400px)": {
                fontSize: "11px",
              },
            }}
          >
            {description}
          </Typography>
        </Box>
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 2 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Typography fontWeight={700} color="#434E58" sx={{ fontFamily: "Cairo, sans-serif", fontSize: isMobile ? "13px" : "16px" }}>
            الحالة:
          </Typography>
          <Switch
            checked={statusOpen}
            onChange={e => onToggleStatus?.(e.target.checked)}
            color="success"
            sx={{
              "& .MuiSwitch-thumb": { bgcolor: "#1C8379" },
              "& .MuiSwitch-track": { bgcolor: "#E5E7EB" },
            }}
          />
          <Typography
            fontWeight={700}
            sx={{
              color: statusOpen ? "#1C8379" : "#d32f2f",
              fontFamily: "Cairo, sans-serif",
              fontSize: isMobile ? "13px" : "16px",
            }}
          >
            {statusOpen ? "مفتوحة" : "مغلقة"}
          </Typography>
        </Stack>
        <Button
          variant="contained"
          sx={{
            bgcolor: "#1C8379",
            color: "#fff",
            fontWeight: "bold",
            fontFamily: "Cairo, sans-serif",
            borderRadius: "10px",
            px: 3,
            py: 1,
            fontSize: { xs: "13px", md: "16px" },
            boxShadow: "0 2px 8px #1C837933",
            "&:hover": { bgcolor: "#15645d" },
            transition: "font-size 0.2s",
          }}
          onClick={onDetails}
        >
          تفاصيل
        </Button>
      </Stack>
    </Card>
  );
}
