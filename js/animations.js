// الدالة المسؤولة عن بناء عنصر قلب جديد في الصفحة
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.classList.add('heart');
    
    // 1. حساب الموقع الأفقي باستخدام الـ Pixels عشان نمنع مشكلة الخط الواحد
    const randomX = Math.random() * window.innerWidth;
    heart.style.left = `${randomX}px`; 
    
    // 2. مدة نزول عشوائية بين 4 إلى 7 ثواني (أبطأ شوي عشان تكون أروق)
    const duration = Math.random() * 3 + 4;
    heart.style.animationDuration = `${duration}s`; 
    
    // 3. حجم عشوائي للقلوب
    heart.style.fontSize = `${Math.random() * 1.2 + 0.8}rem`; 
    
    // 4. السحر هنا: إعطاء كل قلب ميلان عشوائي (Sway) يمين أو يسار أثناء النزول
    const sway = (Math.random() - 0.5) * 150; // بيميل بين -75 و 75 بكسل
    heart.style.setProperty('--sway', `${sway}px`);
    
    // حقن العنصر داخل الحاوية
    document.getElementById('hearts-container').appendChild(heart);
    
    // تنظيف الذاكرة بعد انتهاء حركة القلب
    setTimeout(() => {
        heart.remove();
    }, duration * 1000 + 500); 
}

// تنفيذ الدالة كل 400 جزء من الثانية لإنشاء تيار مستمر وأنيق
setInterval(createHeart, 400);