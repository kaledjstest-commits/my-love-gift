// التقاط العناصر
const textElement = document.getElementById('typewriter-text');
const heartElement = document.getElementById('beating-heart');
const timerElement = document.getElementById('love-timer'); // التقطنا عنصر المؤقت

// --- إعدادات التاريخ ---
// قم بتغيير هذا التاريخ إلى اليوم الذي تعرفتم فيه (YYYY-MM-DD)
// تأكد من ترك حرف T والوقت 00:00:00 كما هو
const startDate = new Date("2025-08-12T01:00:00").getTime(); 

// الرسالة
const message = "إلى حبيبتي... \nمن أول يوم دخلتي فيه حياتي، وكل شيء صار أجمل.\nحبيت أبرمجلك هاي الهدية البسيطة بإيدي عشان أثبتلك مكانتك عندي قديش  بحبك.\nأنتِ أجمل صدفة بحياتي، ومستحيل أتخيل يومي بدونك.\nكل عام وأنتِ بخير...\nبحبك جداً! ❤️";

let index = 0;
const typingSpeed = 80;

textElement.innerHTML = '<span class="cursor"></span>';

// الدالة المسؤولة عن المؤقت الزمني
function updateTimer() {
    const now = new Date().getTime();
    const difference = now - startDate;

    // حساب الأيام، الساعات، الدقائق، والثواني من الميلي ثانية
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // ضخ الأرقام في عناصر الـ HTML
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// دالة الآلة الكاتبة
function typeWriter() {
    if (index < message.length) {
        const currentText = message.substring(0, index + 1);
        textElement.innerHTML = currentText + '<span class="cursor"></span>';
        index++;
        setTimeout(typeWriter, typingSpeed);
    } else {
        // لما تخلص الرسالة: نظهر القلب والمؤقت معاً
        textElement.innerHTML = message;
        heartElement.style.display = 'block';
        timerElement.style.display = 'block'; // إظهار المؤقت
        
        // تشغيل المؤقت وتحديثه كل ثانية (1000 ميلي ثانية)
        updateTimer(); // تشغيل فوري أول مرة
        setInterval(updateTimer, 1000); // تحديث مستمر
    }
}

// تشغيل الرسالة بعد ثانية من فتح الصفحة
setTimeout(typeWriter, 1000);