<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>تحديث من الجامعة - حالة طلب التدريب</title>
</head>
<body style="background:#f3f6fa;padding:0;margin:0;">
    <div style="max-width:520px;
                margin:60px auto 60px auto;
                background:#fff;
                border-radius:20px;
                box-shadow:0 2px 8px #0001;
                padding:48px 32px 40px 32px;
                ">
        <div style="text-align:center;margin-bottom:24px;">
            <img src="https://drive.google.com/uc?export=view&id=1_RvU_99aZWtKDnQHIxjXmdvddYpFYSAg"
                 alt="شعار تدرّب"
                 style="width:120px;max-width:100%;margin-bottom:18px;" />
        </div>
        
        <div style="text-align:center;margin-bottom:32px;">
            @if($universityStatus === 'مقبولة')
                <div style="display:inline-block;padding:18px 40px 14px 40px;background:#d6f7e3;color:#219150;font-size:22px;font-weight:bold;border-radius:14px;">
                    <span style="font-size:32px;vertical-align:middle;">✅</span>
                    <span style="margin-right:10px;vertical-align:middle;">مقبول</span>
                </div>
            @elseif($universityStatus === 'مرفوضة')
                <div style="display:inline-block;padding:18px 40px 14px 40px;background:#ffeaea;color:#d32f2f;font-size:22px;font-weight:bold;border-radius:14px;">
                    <span style="font-size:32px;vertical-align:middle;">❌</span>
                    <span style="margin-right:10px;vertical-align:middle;">مرفوض</span>
                </div>
            @else
                <div style="display:inline-block;padding:18px 40px 14px 40px;background:#fff8e1;color:#f57c00;font-size:22px;font-weight:bold;border-radius:14px;">
                    <span style="font-size:32px;vertical-align:middle;">⏳</span>
                    <span style="margin-right:10px;vertical-align:middle;">قيد المراجعة</span>
                </div>
            @endif
        </div>
        
        <h2 style="color:#317B74;text-align:center;margin-bottom:0;font-size:24px;">
            تحديث من الجامعة
        </h2>
        <h3 style="color:#317B74;text-align:center;margin-top:0;font-size:18px;font-weight:normal;">
            عزيزي/عزيزتي {{ $studentName }}
        </h3>
        
        <p style="font-size:18px;color:#222;text-align:center;margin-top:30px;font-weight:bold;">
            {{ $messageText }}
        </p>
        
        <p style="font-size:15px;color:#888;text-align:center;margin-top:40px;">
            مع تحيات فريق <span style="color:#317B74;font-weight:bold;">تدرّب</span>
        </p>
        
        <div style="text-align:center;margin-top:30px;padding-top:20px;border-top:1px solid #eee;">
            <p style="font-size:12px;color:#999;margin:0;">
                هذا الإيميل تم إرساله تلقائياً من منصة تدرّب
            </p>
            <p style="font-size:12px;color:#999;margin:5px 0 0 0;">
                لا تقم بالرد على هذا الإيميل
            </p>
        </div>
    </div>
</body>
</html>