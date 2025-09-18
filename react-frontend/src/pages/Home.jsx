import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <>
      {/* الهيرو */}
      <div className="home-container" dir="rtl">
        <header className="navbar">
          <div className="navbar-content">
            <div className="logo">
              <img src="/images/logo.png" alt="Tadrab Logo" />
            </div>
            <ul className="nav-list">
              <li className="active">الرئيسية</li>
              <li>عن التدريب</li>
              <li>الشركات</li>
              <li>التخصصات</li>
              <li>تواصل معنا</li>
            </ul>
            <button className="login-btn">تسجيل الدخول</button>
          </div>
        </header>

        <main className="main-section">
          <div className="left-visual" aria-hidden="true">
            <div className="rect-teal" />
            <div className="orange-top" />
            <div className="orange-bottom" />
            <img src="/images/student.png" alt="مجموعة طلاب" className="hero-image" />
          </div>

          <div className="main-content">
            <h1 className="main-title">انطلق نحو مستقبل مهني استثنائي</h1>
            <p className="main-desc">
              منصتنا توفر لك أفضل فرص التدريب الميداني مع أبرز الشركات في مختلف
              المجالات سواء كنت طالبًا تبحث عن مواهب واعدة فأنت في المكان المناسب.
            </p>
            <div className="main-buttons">
              <button className="search-btn">ابحث عن تدريب</button>
              <button className="partner-btn">كن شريكًا</button>
            </div>
          </div>
        </main>
      </div>

      {/* لماذا تختارنا */}
      <section className="why-us-section">
        <div className="why-container">
          {/* يسار: البطاقات */}
          <div className="why-left">
            <div className="why-grid">
              <div className="why-card">
                <img className="why-icon" src="/images/fa-solid_hands-helping.png" alt="" />
                <h3 className="why-card-title">تواصل سريع مع الشركات</h3>
                <p className="why-card-desc">
                  تقدم للتدريب بضغطة زر، نظامنا يضمن وصول طلبك مباشرة لمسؤول.
                </p>
              </div>

              <div className="why-card">
                <img className="why-icon" src="/images/flat-color-icons_search.png" alt="" />
                <h3 className="why-card-title">اكتشف فرصًا لك</h3>
                <p className="why-card-desc">
                  نوفر لك قائمة بفرص تدريبية مُصنّفة حسب تخصصك لتجد ما يناسبك بدقة.
                </p>
              </div>

              <div className="why-card">
                <img className="why-icon" src="/images/Icon.png" alt="" />
                <h3 className="why-card-title">تقييم بناء وتغذية راجعة</h3>
                <p className="why-card-desc">
                  احصل على تقييم مفصل من مدربك يوضح نقاط قوتك ومجالات التطوير.
                </p>
              </div>

              <div className="why-card">
                <img className="why-icon" src="/images/noto_graduation-cap.png" alt="" />
                <h3 className="why-card-title">استعد لسوق العمل</h3>
                <p className="why-card-desc">
                  تمتع بوصول إلى ورش عمل تمهيدية ونصائح لكتابة السيرة الذاتية.
                </p>
              </div>
            </div>
          </div>

          {/* يمين: العنوان والصورة */}
          <div className="why-right">
            <div className="why-head">
              <div className="why-head-row">
                <div className="why-kicker">لماذا تختارنا</div>
                <span className="why-line" />
              </div>
              <h2 className="why-title">
                اكتشف تجربة تعلّم <span>استثنائية</span>
              </h2>
            </div>

            <div className="why-photo">
              <img className="why-photo-back back-1" src="/images/c2.png" alt="" aria-hidden="true" />
              <img className="why-photo-img" src="/images/c1.png" alt="فريق عمل" />
              <img className="why-photo-back back-2" src="/images/c2.png" alt="" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* الإحصائيات */}
      <section className="stats-section" dir="rtl" aria-label="إحصائيات المنصة">
        <div className="stats-blob stats-blob--left" aria-hidden="true" />
        <div className="stats-blob stats-blob--right" aria-hidden="true" />

        <div className="stats-container">
          <div className="stat">
            <div className="stat-circle">
              <img src="/images/t2.png" alt="نسبة التوظيف" />
            </div>
            <div className="stat-value">٪70</div>
            <div className="stat-label">نسبة التوظيف</div>
          </div>

          <div className="stat">
            <div className="stat-circle">
              <img src="/images/t3.png" alt="عدد التخصصات" />
            </div>
            <div className="stat-value">+140</div>
            <div className="stat-label">عدد التخصصات</div>
          </div>

          <div className="stat">
            <div className="stat-circle">
              <img src="/images/t4.png" alt="عدد الدورات" />
            </div>
            <div className="stat-value">+100</div>
            <div className="stat-label">عدد الدورات</div>
          </div>

          <div className="stat">
            <div className="stat-circle">
              <img src="/images/t5.png" alt="عدد الطلاب" />
            </div>
            <div className="stat-value">+140</div>
            <div className="stat-label">عدد الطلاب</div>
          </div>

          <div className="stat">
            <div className="stat-circle">
              <img src="/images/t1.png" alt="عدد الشركات" />
            </div>
            <div className="stat-value">+40</div>
            <div className="stat-label">عدد الشركات</div>
          </div>
        </div>
      </section>
      {/* سلايدر الشركات */}
<section className="partners" dir="rtl" aria-label="شركاتنا">
  <div className="partners-container">
    <h3 className="partners-title">اكتشف فرصتك مع أفضل الشركات</h3>

    <div className="partners-viewport">
      <ul className="partners-track">
        {[
        
          "/images/cards1.png",
          "/images/Cards2.png",
          "/images/Cards3.png",
          // نكرر نفس الصور لعمل مسار طويل للسكرول
          
          "/images/cards1.png",
          "/images/Cards2.png",
          "/images/Cards3.png",
        ].map((src, i) => (
          <li className="partners-card" key={i}>
            <img src={src} alt={`شركة ${i + 1}`} draggable="false" />
          </li>
        ))}
      </ul>
    </div>
  </div>
</section>
{/* ===== قسم اختر تخصّصك (بطاقات عائمة) ===== */}
<section className="majors-cta" dir="rtl">
  <div className="majors-panel">
    {/* البطاقات العائمة على اليسار */}

    {/* البطاقات العائمة على اليمين */}
  <div className="majors-float majors-float--top" style={{right: 'clamp(520px, 38vw, 600px)', left: 'auto', top: 0, transform: 'translateY(-28%)'}}>
      <div className="major-card major-card--sm">
        <img className="major-icon" src="/images/eng.png" alt="هندسة" />
        <h3 className="major-title">هندسة</h3>
        <p className="major-sub">20 دورة</p>
        <img className="major-plus" src="/images/plus.png" alt="" />
      </div>
    </div>

  <div className="majors-float majors-float--bottom" style={{right: 'clamp(520px, 38vw, 600px)', left: 'auto', bottom: 0, transform: 'translateY(28%)'}}>
      <div className="major-card major-card--sm">
        <img className="major-icon" src="/images/it.png" alt="علوم الحاسوب" />
        <h3 className="major-title">علوم الحاسوب</h3>
        <p className="major-sub">20 دورة</p>
        <img className="major-plus" src="/images/plus.png" alt="" />
      </div>
    </div>

    {/* بطاقة طب بشري داخل الشريط (يسار) */}
    <div className="major-card major-card--doc" style={{left: 'clamp(24px, 3vw, 44px)', right: 'auto', position: 'absolute', top: '50%', transform: 'translateY(-50%)'}}>
      <img className="major-icon" src="/images/doc.png" alt="طب بشري" />
      <h3 className="major-title">طب بشري</h3>
      <p className="major-sub">12 دورة</p>
      <img className="major-plus" src="/images/plus.png" alt="" />
    </div>

    {/* النص والزر */}
    <div className="majors-head">
      <h3 className="majors-heading"
      >لماذا تختارنا ــــــــــــــــــــــ

      </h3>
      <h2 className="majors-copy">
        ابحث عن <span>تدريبك المثالي</span> بين مئات
        الفرص في مختلف المجالات
      </h2>
      <button className="majors-btn">اختر تخصّصك</button>
    </div>
  </div>
</section>



    {/* ===== تواصل معنا ===== */}
    <section className="contact-section" dir="rtl">
      <div className="contact-container">
        <div className="contact-map">
          <img src="/images/map.png" alt="خريطة الموقع" className="map-img" />
        </div>
        <div className="contact-form-box">
          <h2 className="contact-title">نحن هنا لمساعدتك</h2>
          <p className="contact-desc">
            نرحب بأسئلتك واستشاراتك في أي وقت. فريق الدعم جاهز للرد خلال 24ساعة. هل لديك استفسار؟
          </p>
          <form className="contact-form">
            <label>الاسم:</label>
            <input type="text" placeholder="أدخل الاسم" />
            <label>البريد الالكتروني:</label>
            <input type="email" placeholder="أدخل البريد الالكتروني" />
            <label>الموضوع:</label>
            <input type="text" placeholder="أدخل اسم الموضوع" />
            <label>الرسالة:</label>
            <textarea placeholder="اخبرني بماذا استطيع ان اساعدك؟" rows={4}></textarea>
            <button type="submit" className="contact-btn">تسجيل</button>
          </form>
        </div>
      </div>
    </section>
    {/* ===== معلومات التواصل ===== */}
    <section className="contact-info-section" dir="rtl">
      <div className="contact-info-container">
        <div className="contact-info-card">
          <img src="/images/mobile.png" alt="الهاتف" className="contact-info-icon" />
          <h3 className="contact-info-title">الهاتف</h3>
          <a href="tel:0590000000" className="contact-info-link">0590000000</a>
        </div>
        <div className="contact-info-card">
          <img src="/images/location.png" alt="الموقع" className="contact-info-icon" />
          <h3 className="contact-info-title">الموقع</h3>
          <div className="contact-info-link">غزة، شارع الشهداء، برج النصر</div>
        </div>
        <div className="contact-info-card">
          <img src="/images/email.png" alt="البريد الإلكتروني" className="contact-info-icon" />
          <h3 className="contact-info-title">البريد الالكتروني</h3>
          <a href="mailto:example@domain.com" className="contact-info-link">example@domain.com</a>
        </div>
      </div>
    </section>
    {/* ===== التقييمات ===== */}
    <section className="testimonials-section" dir="rtl">
      <div className="testimonials-bg">
        <div className="testimonials-yellow-bg"></div>
        <div className="testimonials-header">
          <div className="testimonials-title-row">
            <span className="testimonials-title-line"></span>
            <span className="testimonials-title">التقييمات</span>
            <span className="testimonials-title-line"></span>
          </div>
          <h2 className="testimonials-main-title">آراء من قلب التجربة</h2>
          <div className="testimonials-desc">تقييمات صادقة من طلابنا الذين عاشوا تجربة التدريب ويريدون مشاركة انطباعاتهم معك.</div>
        </div>
        <div className="testimonials-cards">
          <div className="testimonial-card">
            <div className="testimonial-stars">
             <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/graystar.png" alt="نجمة" />
            </div>
            <div className="testimonial-text">
              "تجربتي غيرت مساري المهني بالكامل! كنت أعتقد أن التدريب سيكون نظرياً كما المعتاد، لكن المفاجأة كانت بحجم التحول الذي حدث. خلال شهرين فقط، عملت على مشروع حقيقي لتطوير تطبيق جوال وتعلمت تقنيات جديدة لم أكن أتعلمها وحدي. المدربون كانوا داعمين ويقدمون ملاحظات قيمة باستمرار."
            </div>
            <div className="testimonial-user-row">
              <div className="testimonial-user-info">
                <div className="testimonial-user-name">سارة محمود</div>
                <div className="testimonial-user-major">تكنولوجيا معلومات</div>
              </div>
              <span className="testimonial-user-img-wrap">
                <img src="/images/Rectangle.png" alt="إطار" className="testimonial-user-rect" />
               
              </span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-stars">
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/yellowstar.png" alt="نجمة" />
              <img src="/images/graystar.png" alt="نجمة" />

            </div>
            <div className="testimonial-text">
              لم أتوقع أن أجد كل هذا الدعم والتلقائي! من اليوم الأول، شعرت أني جزء من فريق عمل حقيقي. المسؤولون عن التدريب كانوا يهتمون بأدق التفاصيل، من شرح المهام إلى تقديم تغذية راجعة شاملة تساعدني على التطور.
            </div>
            <div className="testimonial-user-row">
              <div className="testimonial-user-info">
                <div className="testimonial-user-name">أحمد محمد</div>
                <div className="testimonial-user-major">طب بشري</div>
              </div>
              <span className="testimonial-user-img-wrap">
                <img src="/images/Rectangle.png" alt="إطار" className="testimonial-user-rect" />
              
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
    
  );
};

// لا يوجد تصدير افتراضي هنا، التصدير في الأسفل

// ====== الفوتر ======
// يمكنك نقل هذا إلى مكون منفصل لاحقًا إذا رغبت
function Footer() {
  return (
    <footer className="footer-main" dir="rtl">
      <div className="footer-container">
        {/* أقسام الموقع */}
        <div className="footer-col">
          <h3 className="footer-title">أقسام الموقع الرئيسية:</h3>
          <ul className="footer-list">
            <li><span className="footer-icon"><img src="/images/main.png" alt="الرئيسية" style={{width:'28px',verticalAlign:'middle'}} /></span> الرئيسية</li>
            <li><span className="footer-icon"><img src="/images/Books.png" alt="البحث عن تدريب" style={{width:'28px',verticalAlign:'middle'}} /></span> البحث عن تدريب</li>
            <li><span className="footer-icon"><img src="/images/compny.png" alt="الشركات المتعاونة" style={{width:'28px',verticalAlign:'middle'}} /></span> الشركات المتعاونة</li>
            <li><span className="footer-icon"><img src="/images/star.png" alt="التقييمات" style={{width:'28px',verticalAlign:'middle'}} /></span> التقييمات</li>
          </ul>
        </div>
        {/* وسائل التواصل */}
        <div className="footer-col">
          <h3 className="footer-title">وسائل التواصل الاجتماعي:</h3>
          <ul className="footer-list">
            <li><span className="footer-icon"><img src="/images/facebook.png" alt="facebook" style={{width:'28px',verticalAlign:'middle'}} /></span> فيسبوك</li>
            <li><span className="footer-icon"><img src="/images/insta.png" alt="insta" style={{width:'28px',verticalAlign:'middle'}} /></span> انستغرام</li>
            <li><span className="footer-icon"><img src="/images/twitter.png" alt="twitter" style={{width:'28px',verticalAlign:'middle'}} /></span> تويتر</li>
            <li><span className="footer-icon"><img src="/images/youtube.png" alt="youtube" style={{width:'28px',verticalAlign:'middle'}} /></span> يوتيوب</li>
          </ul>
        </div>
        {/* معلومات الاتصال */}
        <div className="footer-col">
          <h3 className="footer-title">معلومات الاتصال الأساسية:</h3>
          <ul className="footer-list">
            <li><span className="footer-icon"><img src="/images/orenglocation.png" alt="location" style={{width:'28px',verticalAlign:'middle'}} /></span> غزة، شارع الشهداء، برج النصر (مثال)</li>
            <li><span className="footer-icon"><img src="/images/ophone.png" alt="phone" style={{width:'28px',verticalAlign:'middle'}} /></span> 1800 123 970 (رقم وهمي)</li>
            <li><span className="footer-icon"><img src="/images/oemail.png" alt="email" style={{width:'28px',verticalAlign:'middle'}} /></span> info@training-platform.ps</li>
            <li><span className="footer-icon"><img src="/images/clock.png" alt="clock" style={{width:'28px',verticalAlign:'middle'}} /></span> الأحد - الخميس (8 ص - 4 م)</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}


const HomeWithFooter = () => (
  <>
    <Home />
    <Footer />
  </>
);

export default HomeWithFooter;
