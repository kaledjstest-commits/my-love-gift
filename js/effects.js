function initBackground(symbols, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    setInterval(() => {
        const item = document.createElement('div');
        item.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        item.style.position = 'fixed';
        item.style.top = '-50px';
        item.style.left = Math.random() * 100 + 'vw';
        item.style.fontSize = (Math.random() * 1 + 1) + 'rem';
        item.style.opacity = '0.3';
        item.style.zIndex = '-1'; // خلف كل شيء
        item.style.pointerEvents = 'none';
        item.style.transition = 'all 10s linear';
        
        container.appendChild(item);

        // تشغيل الحركة بعد لحظة
        setTimeout(() => {
            item.style.transform = `translateY(105vh) rotate(${Math.random() * 360}deg)`;
        }, 50);

        // حذف العنصر بعد انتهاء حركته
        setTimeout(() => item.remove(), 10000);
    }, 800);
}