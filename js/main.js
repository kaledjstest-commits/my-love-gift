// ==========================================
// 1. برمجة شاشة التحميل (Loading Screen)
// ==========================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.getElementById('loading-text');
    
    // تغيير النص بعد ثانية ونصف
    setTimeout(() => {
        if(loadingText) loadingText.innerText = "مستعدة؟... 🎁";
    }, 1500);

    // إخفاء الشاشة تماماً بعد 3.5 ثواني
    setTimeout(() => {
        if(loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.remove();
            }, 800);
        }
    }, 3500);
});

// ==========================================
// 2. برمجة أزرار الصفحة الرئيسية
// ==========================================
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionText = document.getElementById('question-text');

const messages = [
    "متأكد؟ 🥺",
    "فكر كمان مرة! 😢",
    "عشان خاطري؟ 😭",
    "رح أزعل منك! 💔",
    "مستحيل أخليك تضغط لا! 😤",
    "خلص ما في خيار لا! 😂❤️"
];

let noClickCount = 0; 
let yesScale = 1;     
let isMoving = false; // متغير الأمان لمنع التكرار السريع

function handleNoInteraction() {
    // إذا كان الزر يتحرك حالياً، تجاهل اللمسة الجديدة لمنع الاختفاء السريع
    if (isMoving) return; 
    isMoving = true;

    // تغيير النص
    if (noClickCount < messages.length) {
        questionText.innerText = messages[noClickCount];
    }

    // إخفاء الزر في المحاولة الأخيرة
    if (noClickCount === messages.length - 1) {
        noBtn.style.display = 'none';
    }

    noClickCount++;

    // تكبير زر نعم
    yesScale += 0.4; 
    yesBtn.style.transform = `scale(${yesScale})`;

  // هروب زر لا
    if (noBtn.style.display !== 'none') {
        noBtn.classList.add('runaway'); 
        noBtn.style.right = 'auto'; 

        // 🌟 السطر السحري لحل مشكلة المربع الأبيض 🌟
        // نقل الزر برمجياً من داخل المربع إلى الصفحة الرئيسية (body) ليتحرر تماماً
        if (noBtn.parentElement !== document.body) {
            document.body.appendChild(noBtn);
        }

        // حساب المساحة المتاحة في الشاشة كاملة
        const maxX = window.innerWidth - noBtn.offsetWidth - 20;
        const maxY = window.innerHeight - noBtn.offsetHeight - 20;

        // توليد إحداثيات عشوائية
        const randomX = Math.max(20, Math.random() * maxX);
        const randomY = Math.max(20, Math.random() * maxY);

        // تطبيق الإحداثيات
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
    }

    // تحرير متغير الأمان بعد 300 جزء من الثانية ليسمح بهروب جديد
    setTimeout(() => {
        isMoving = false;
    }, 300);
}

// استخدام mouseenter بدلاً من mouseover لضمان تفاعل مرة واحدة فقط عند كل اقتراب
noBtn.addEventListener('mouseenter', handleNoInteraction);
noBtn.addEventListener('click', handleNoInteraction);

// برمجة زر "نعم" وتأثير الـ Confetti
yesBtn.addEventListener('click', () => {
    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
    });
    
    setTimeout(() => {
        window.location.href = 'gifts.html';
    }, 2500);
});