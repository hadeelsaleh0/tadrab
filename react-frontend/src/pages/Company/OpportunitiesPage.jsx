import * as React from "react";
import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Pagination from "@mui/material/Pagination"; 
import Avatar from "@mui/material/Avatar";
import Switch from "@mui/material/Switch";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import DialogContentText from "@mui/material/DialogContentText";
import MenuItem from "@mui/material/MenuItem";
import AddIcon from "@mui/icons-material/Add";

export default function OpportunitiesPage() {
  const perPage = 5;
  const [page, setPage] = useState(1);
  const [opportunities, setOpportunities] = useState([]);
  const [companyImage, setCompanyImage] = useState("");
  const [toast, setToast] = useState({ open: false, message: "", severity: "info" });
  const showToast = (message, severity = "info") => setToast({ open: true, message, severity });
  const handleToastClose = () => setToast(prev => ({ ...prev, open: false }));

  useEffect(() => {
    // جلب بيانات الفرص - تحديث URL
    fetch("http://127.0.0.1:8000/api/opportunities", {
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("token"),
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
    })
      .then(res => res.json())
      .then(data => {
        const mapped = data.map(op => ({
          id: op.opportunity_id,
          title: op.title,
          description: op.description,
          startDate: op.start_date,
          endDate: op.end_date,
          type: op.training_type,
          traineesCount: op.max_trainees,
          statusOpen: op.status === "open" || op.status === "active",
        }));
        setOpportunities(mapped);
      })
      .catch(error => console.error("Error fetching opportunities:", error));

    // جلب صورة الشركة - تحديث URL
    fetch("http://127.0.0.1:8000/api/company/account/profile", {
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("token"),
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
    })
      .then(res => res.json())
      .then(data => {
        setCompanyImage(data.img || "");
      })
      .catch(error => console.error("Error fetching company image:", error));
  }, []);

  const pageCount = Math.ceil(opportunities.length / perPage);
  const toShow = opportunities.slice((page - 1) * perPage, page * perPage);

  // دالة تغيير حالة السويتش
  const handleToggleStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/opportunities/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + localStorage.getItem("token"),
          "Accept": "application/json",
        },
        body: JSON.stringify({ status: newStatus ? "open" : "closed" }),
      });

      if (res.ok) {
        setOpportunities((prev) =>
          prev.map((op) =>
            op.id === id ? { ...op, statusOpen: newStatus } : op
          )
        );
      } else {
        const errorText = await res.text();
        console.error("Error response:", errorText);
        alert("حدث خطأ أثناء تعديل الحالة");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("حدث خطأ أثناء تعديل الحالة");
    }
  };

  const [openAdd, setOpenAdd] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    type: "",
    traineesCount: "",
  });

  const trainingTypes = [
    { value: "كلية الطب", label: "كلية الطب" },
    { value: "كلية الهندسة", label: "كلية الهندسة" },
    { value: "كلية تكنولوجيا المعلومات", label: "كلية تكنولوجيا المعلومات" },
    { value: "كلية العلوم", label: "كلية العلوم" },
    { value: "كلية العلوم الصحية", label: "كلية العلوم الصحية" },
    { value: "كلية التمريض", label: "كلية التمريض" },
    { value: "كلية الاقتصاد والعلوم الإدارية", label: "كلية الاقتصاد والعلوم الإدارية" },
    { value: "كلية الشريعة والقانون", label: "كلية الشريعة والقانون" },
    { value: "كلية الآداب", label: "كلية الآداب" },
    { value: "كلية التربية", label: "كلية التربية" },
  ];

  const handleAddOpportunity = async () => {
    if (!form.title || !form.description || !form.startDate || !form.endDate || !form.type || !form.traineesCount) {
      showToast("يرجى تعبئة جميع الحقول", "warning");
      return;
    }

    const data = {
      title: form.title,
      description: form.description,
      start_date: form.startDate,
      end_date: form.endDate,
      training_type: form.type,
      max_trainees: parseInt(form.traineesCount),
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/api/opportunities", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + localStorage.getItem("token"),
          "Accept": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const newOpportunity = await res.json();
        
        // إضافة الفرصة الجديدة للقائمة
        setOpportunities(prev => [
          {
            id: newOpportunity.opportunity_id || newOpportunity.id,
            title: newOpportunity.title,
            description: newOpportunity.description,
            startDate: newOpportunity.start_date,
            endDate: newOpportunity.end_date,
            type: newOpportunity.training_type,
            traineesCount: newOpportunity.max_trainees,
            statusOpen: newOpportunity.status === 'open' || newOpportunity.status === 'active',
          },
          ...prev
        ]);
        
        // إعادة تعيين النموذج وإغلاق النافذة
        setForm({ title: "", description: "", startDate: "", endDate: "", type: "", traineesCount: "" });
        setOpenAdd(false);
        showToast("تم إنشاء الفرصة بنجاح", "success");
      } else {
        let message = "حدث خطأ أثناء إضافة الفرصة";
        try {
          const ct = res.headers.get("content-type") || "";
          if (ct.includes("application/json")) {
            const errorData = await res.json();
            console.error("Error response:", errorData);
            message = errorData.message || message;
          } else {
            const text = await res.text();
            console.error("Error response (text):", text);
          }
        } catch (e) {
          console.error("Error parsing error response:", e);
        }
        showToast(message, "error");
      }
    } catch (error) {
      console.error("Error adding opportunity:", error);
      showToast("حدث خطأ أثناء إضافة الفرصة", "error");
    }
  };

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

  const handleSaveEdit = async () => {
    const data = {
      title: editForm.title,
      description: editForm.description,
      start_date: editForm.startDate,
      end_date: editForm.endDate,
      training_type: editForm.type,
      max_trainees: parseInt(editForm.traineesCount),
      status: editForm.statusOpen ? "open" : "closed",
    };

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/opportunities/${editForm.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        // إعادة جلب البيانات
        const updated = await fetch("http://127.0.0.1:8000/api/opportunities", {
          headers: {
            "Authorization": "Bearer " + localStorage.getItem("token"),
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
        }).then(res => res.json());

        const mapped = updated.map(op => ({
          id: op.opportunity_id,
          title: op.title,
          description: op.description,
          startDate: op.start_date,
          endDate: op.end_date,
          type: op.training_type,
          traineesCount: op.max_trainees,
          statusOpen: op.status === "open" || op.status === "active",
        }));
        setOpportunities(mapped);
        setEditOpen(false);
      } else {
        const errorText = await res.text();
        console.error("Error response:", errorText);
        alert("حدث خطأ أثناء حفظ التغييرات");
      }
    } catch (error) {
      console.error("Error saving changes:", error);
      alert("حدث خطأ أثناء حفظ التغييرات");
    }
  };

  return (
    <Box sx={{ mt: 4, px: { xs: 1, md: 4 }, fontFamily: "Cairo, sans-serif", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", maxWidth: 1100, mx: "auto", bgcolor: "#E9F8F6", minHeight: '100vh' }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4, mt: 0, width: "100%" }}>
        <Typography variant="h4" fontWeight={900} color="#317B74" sx={{ textAlign: "center", fontFamily: "Cairo", letterSpacing: "1px", flex: 1 }}>فرص التدريب</Typography>
        <Button variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 3, fontWeight: 900, bgcolor: "#1C8379", color: "#fff" }} onClick={() => setOpenAdd(true)}>إنشاء فرصة تدريب</Button>
      </Box>

      <Stack spacing={3} sx={{ width: "100%" }}>
        {toShow.map((op) => (
          <OpportunityCard
            key={op.id}
            id={op.id}
            title={op.title}
            description={op.description}
            statusOpen={op.statusOpen}
            companyImage={companyImage}
            onToggleStatus={handleToggleStatus}
            onDetails={() => handleOpenEdit(op)}
          />
        ))}

        {opportunities.length > 0 && (
          <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", py: 2 }}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, val) => setPage(val)}
              color="primary"
              shape="rounded"
            />
          </Box>
        )}
      </Stack>

      {/* نافذة إضافة فرصة */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontFamily: "Cairo", fontWeight: 800, textAlign: "center", fontSize: 26, letterSpacing: "1px", mb: 1 }}>
          إنشاء فرصة تدريب جديدة
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 3, fontFamily: "Cairo", textAlign: "center", fontSize: 16, color: "#317B74", fontWeight: 600 }}>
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
            <Stack direction="row" gap={2}>
              <TextField
                label="تاريخ البداية"
                type="date"
                value={form.startDate}
                onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
              />
              <TextField
                label="تاريخ النهاية"
                type="date"
                value={form.endDate}
                onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
              />
            </Stack>
            <Stack direction="row" gap={2}>
              <TextField
                label="نوع التدريب"
                select
                value={form.type}
                onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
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
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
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
            sx={{ bgcolor: "#317B74", fontFamily: "Cairo", fontWeight: 700, px: 4, borderRadius: 2, fontSize: 16 }}
          >
            إضافة الفرصة
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={handleToastClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <MuiAlert onClose={handleToastClose} severity={toast.severity} variant="filled" sx={{ width: "100%" }}>
          {toast.message}
        </MuiAlert>
      </Snackbar>

      {/* نافذة تعديل فرصة */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontFamily: "Cairo", fontWeight: 800, textAlign: "center", fontSize: 26, letterSpacing: "1px", mb: 1 }}>
          تفاصيل الفرصة التدريبية
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 3, fontFamily: "Cairo", textAlign: "center", fontSize: 16, color: "#317B74", fontWeight: 600 }}>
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
            <Stack direction="row" gap={2}>
              <TextField
                label="تاريخ البداية"
                type="date"
                value={editForm.startDate}
                onChange={e => setEditForm(f => ({ ...f, startDate: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
              />
              <TextField
                label="تاريخ النهاية"
                type="date"
                value={editForm.endDate}
                onChange={e => setEditForm(f => ({ ...f, endDate: e.target.value }))}
                InputLabelProps={{ shrink: true }}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
              />
            </Stack>
            <Stack direction="row" gap={2}>
              <TextField
                label="نوع التدريب"
                select
                value={editForm.type}
                onChange={e => setEditForm(f => ({ ...f, type: e.target.value }))}
                required
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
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
                sx={{ bgcolor: "#F8FAFC", borderRadius: 2, flex: 1 }}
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
            sx={{ bgcolor: "#317B74", fontFamily: "Cairo", fontWeight: 700, px: 4, borderRadius: 2, fontSize: 16 }}
          >
            حفظ التغييرات
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// OpportunityCard
function OpportunityCard({ id, title, description, statusOpen, companyImage, onToggleStatus, onDetails }) {
  return (
    <Card sx={{ borderRadius: "20px", boxShadow: "0 4px 24px #1C837933", mb: 3, bgcolor: "#fff", p: 3 }}>
      <Stack direction="row" alignItems="center" sx={{ mb: 1 }}>
        <Avatar src={companyImage} sx={{ width: 64, height: 64, bgcolor: "#E5E7EB", border: "2px solid #1C8379" }} />
        <Box sx={{ flex: 1, px: 4 }}>
          <Typography fontWeight={900} color="#317B74">{title}</Typography>
          <Typography color="#434E58" sx={{ mt: 1 }}>{description}</Typography>
        </Box>
      </Stack>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" alignItems="center" spacing={2}>
          <Typography fontWeight={700} color="#434E58">الحالة:</Typography>
          <Switch checked={statusOpen} onChange={e => onToggleStatus(id, e.target.checked)} color="success" />
          <Typography fontWeight={700} sx={{ color: statusOpen ? "#1C8379" : "#d32f2f" }}>{statusOpen ? "مفتوحة" : "مغلقة"}</Typography>
        </Stack>
        <Button variant="contained" sx={{ bgcolor: "#1C8379", color: "#fff" }} onClick={onDetails}>تفاصيل</Button>
      </Stack>
    </Card>
  );
}
