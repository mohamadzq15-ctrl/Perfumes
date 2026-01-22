
const perfumes = [
  // --- المجموعة 1 ---
  {
    name: "Chanel No. 5",
    brand: "Chanel",
    price: 135,
    url: "https://www.chanel.com",
    image: "images/Chanel_No._5.jpg",
  },
  {
    name: "Sauvage",
    brand: "Dior",
    price: 105,
    url: "https://www.dior.com",
    image: "images/sauvage.jpg",
  },
  {
    name: "Bleu de Chanel",
    brand: "Chanel",
    price: 110,
    url: "https://www.chanel.com",
    image: "images/Bleu_de_Chanel.jpg",
  },
  {
    name: "Creed Aventus",
    brand: "Creed",
    price: 365, // عطر نيش غالي
    url: "https://creedboutique.com",
    image: "images/Creed_Aventus.jpg",
  },
  {
    name: "Black Opium",
    brand: "Yves Saint Laurent",
    price: 95,
    url: "https://www.yslbeauty.com",
    image: "images/black_opium.jpg",
  },

  // --- المجموعة 2 ---
  {
    name: "Acqua di Gio",
    brand: "Giorgio Armani",
    price: 85,
    url: "https://www.armanibeauty.com",
    image: "images/acqua_di_gio.jpg",
  },
  {
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    price: 325, // عطر فاخر جداً
    url: "https://www.franciskurkdjian.com",
    image: "images/Baccarat_Rouge_540.jpg",
  },
  {
    name: "Good Girl",
    brand: "Carolina Herrera",
    price: 100,
    url: "https://www.carolinaherrera.com",
    image: "images/good_girl.jpg",
  },
  {
    name: "One Million",
    brand: "Paco Rabanne",
    price: 80,
    url: "https://www.pacorabanne.com",
    image: "images/one_million.jpg",
  },
  {
    name: "La Vie Est Belle",
    brand: "Lancôme",
    price: 90,
    url: "https://www.lancome-usa.com",
    image: "images/la_vie_est_belle.jpg",
  },

  // --- المجموعة 3 ---
  {
    name: "Eros",
    brand: "Versace",
    price: 75,
    url: "https://www.versace.com",
    image: "images/eros.jpg",
  },
  {
    name: "J'adore",
    brand: "Dior",
    price: 115,
    url: "https://www.dior.com",
    image: "images/J'adore.jpg",
  },
  {
    name: "Tobacco Vanille",
    brand: "Tom Ford",
    price: 250,
    url: "https://www.tomford.com",
    image: "images/tobacco_vanille.jpg",
  },
  {
    name: "Libre",
    brand: "Yves Saint Laurent",
    price: 95,
    url: "https://www.yslbeauty.com",
    image: "images/libre.jpg",
  },
  {
    name: "Le Male",
    brand: "Jean Paul Gaultier",
    price: 78,
    url: "https://www.jeanpaulgaultier.com",
    image: "images/le_male.jpg",
  },

  // --- المجموعة 4 ---
  {
    name: "Oud Wood",
    brand: "Tom Ford",
    price: 260,
    url: "https://www.tomford.com",
    image: "images/oud_wood.jpg",
  },
  {
    name: "Daisy",
    brand: "Marc Jacobs",
    price: 88,
    url: "https://www.marcjacobs.com",
    image: "images/daisy.jpg",
  },
  {
    name: "Sì",
    brand: "Giorgio Armani",
    price: 92,
    url: "https://www.armanibeauty.com",
    image: "images/Sì.jpg",
  },
  {
    name: "Guilty",
    brand: "Gucci",
    price: 98,
    url: "https://www.gucci.com",
    image: "images/Guilty.jpg",
  },
  {
    name: "L'Interdit",
    brand: "Givenchy",
    price: 95,
    url: "https://www.givenchybeauty.com",
    image: "images/L'Interdit.jpg",
  },

  // --- المجموعة 5 ---
  {
    name: "Invictus",
    brand: "Paco Rabanne",
    price: 82,
    url: "https://www.pacorabanne.com",
    image: "images/invictus.jpg",
  },
  {
    name: "Light Blue",
    brand: "Dolce & Gabbana",
    price: 70,
    url: "https://www.dolcegabbana.com",
    image: "images/light_blue.jpg",
  },
  {
    name: "Alien",
    brand: "Mugler",
    price: 90,
    url: "https://www.mugler.com",
    image: "images/alien.jpg",
  },
  {
    name: "The One",
    brand: "Dolce & Gabbana",
    price: 85,
    url: "https://www.dolcegabbana.com",
    image: "images/the_one.jpg",
  },
  {
    name: "Boss Bottled",
    brand: "Hugo Boss",
    price: 65,
    url: "https://www.hugoboss.com",
    image: "images/boss_bottled.jpg",
  },

  // --- المجموعة 6 ---
  {
    name: "Fahrenheit",
    brand: "Dior",
    price: 92,
    url: "https://www.dior.com",
    image: "images/fahrenheit.jpg",
  },
  {
    name: "Flowerbomb",
    brand: "Viktor&Rolf",
    price: 115,
    url: "https://us.viktor-rolf.com",
    image: "images/flowerbomb.jpg",
  },
  {
    name: "Black Orchid",
    brand: "Tom Ford",
    price: 140,
    url: "https://www.tomford.com",
    image: "images/black_orchid.jpg",
  },
  {
    name: "Terre d'Hermès",
    brand: "Hermès",
    price: 105,
    url: "https://www.hermes.com",
    image: "images/Terre_d'Hermès.jpg",
  },
  {
    name: "Angel",
    brand: "Mugler",
    price: 95,
    url: "https://www.mugler.com",
    image: "images/angel.jpg",
  },
];

// تحديد الحاوية
const container = document.getElementById("perfumes-container");

// دالة توليد البطاقات (تم تحديثها لعرض السعر)
function renderPerfumes() {
  // التأكد من أننا في الصفحة الرئيسية قبل تنفيذ الكود لتجنب الأخطاء في الصفحات الأخرى
  if (!container) return;

  container.innerHTML = "";

  perfumes.forEach((perfume) => {
    const card = document.createElement("div");
    card.classList.add("card");

    // محتوى البطاقة مع إضافة السعر
    card.innerHTML = `
            <div class="image-wrapper">
                <img src="${perfume.image}" alt="${perfume.name}" onerror="this.src='https://via.placeholder.com/300x300?text=Perfume';">
            </div>
            <div class="card-info">
                <h3>${perfume.name}</h3>
                <p>${perfume.brand}</p>
                <span class="price-tag">$${perfume.price}</span>
            </div>
    
        `;

    // عند الضغط ينتقل للموقع الرسمي
    card.addEventListener("click", () => {
      window.open(perfume.url, "_blank");
    });

    container.appendChild(card);
  });
}

// تشغيل الدالة
document.addEventListener("DOMContentLoaded", renderPerfumes);

// ---------------------------------------------------------
// (بقية أكواد الصفحات الأخرى تبقى كما هي في الأسفل لكي يعمل الموقع بالكامل)
// يمكنك نسخ بقية الأكواد الخاصة بالدعم الفني ونموذج الاتصال هنا إذا كانت مدمجة في ملف واحد
// ---------------------------------------------------------

// ==========================================
// وظائف صفحة تسجيل الدخول
// ==========================================

// التأكد من أننا في صفحة تحتوي على حقل كلمة مرور قبل تشغيل الكود
const togglePassword = document.querySelector("#togglePassword");
const passwordField = document.querySelector("#password");

if (togglePassword && passwordField) {
  togglePassword.addEventListener("click", function () {
    // تبديل نوع الحقل بين password و text
    const type =
      passwordField.getAttribute("type") === "password" ? "text" : "password";
    passwordField.setAttribute("type", type);

    // تغيير شكل الأيقونة (عين مفتوحة/مغلقة)
    this.classList.toggle("fa-eye-slash");
  });
}

// محاكاة عملية تسجيل الدخول (إضافة حيوية)
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); // منع إعادة تحميل الصفحة
    const btn = document.querySelector(".login-btn");
    const originalText = btn.innerText;

    // تغيير نص الزر ليشعر المستخدم بالتفاعل
    btn.innerText = "جاري التحقق...";
    btn.style.opacity = "0.7";

    setTimeout(() => {
      alert("مرحباً بك! تم تسجيل الدخول بنجاح (محاكاة)");
      btn.innerText = originalText;
      btn.style.opacity = "1";
      window.location.href = "index.html"; // إعادة التوجيه للرئيسية
    }, 1500);
  });
}


const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    // 1. إغلاق جميع الأسئلة الأخرى (اختياري، يجعله أكثر ترتيباً)
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});


const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const btn = this.querySelector(".send-btn");
    const originalContent = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    btn.style.opacity = "0.8";

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> تم الإرسال بنجاح';
      btn.style.background = "#25D366";
      btn.style.color = "#fff";

      contactForm.reset();

      setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.background = "#1a1a1a";
        btn.style.color = "#d4af37";
      }, 3000);
    }, 2000);
  });
}
