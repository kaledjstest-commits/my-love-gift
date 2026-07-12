// الكود الخاص بفتح الهدايا بالأنيميشن + كود الـ Easter Egg
let clickCount = 0;

// 1. دالة فتح الهدايا العادية
function openGift(element, targetUrl) {
    element.classList.add('opened');
    setTimeout(() => {
        window.location.href = targetUrl;
    }, 1000);
}

// 2. كود الـ Easter Egg (القلب السري)
document.addEventListener('DOMContentLoaded', () => {
    const triggerHeart = document.getElementById('trigger-heart');
    const secretBox = document.getElementById('secret-box');

    if (triggerHeart) {
        triggerHeart.addEventListener('click', () => {
            clickCount++;
            if (clickCount === 5) {
                secretBox.style.display = 'block';
            }
        });
    }
});

// 3. دالة التحقق من التاريخ
function checkDate() {
    const dob = document.getElementById('dob-input').value;
    if (dob === "2000-10-07") { // ضع التاريخ هنا
        window.location.href = "secret-message.html";
    } else {
        alert("تاريخ مش مضبوط يا غالي! 😉");
    }
}