// التقاط عناصر الـ Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close-lightbox');

// التقاط جميع الصور الموجودة في المعرض
const images = document.querySelectorAll('.gallery-img');
// إضافة حدث الضغط لكل صورة في المعرض
images.forEach(img => {
    img.addEventListener('click', function() {
        // نأخذ مسار الصورة التي تم الضغط عليها ونضعه في الصورة المكبرة
        lightboxImg.src = this.src;
        // نظهر الـ Lightbox عبر تغيير الـ display إلى flex
        lightbox.style.display = 'flex';
    });
});

// إغلاق النافذة عند الضغط على زر X
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// إغلاق النافذة عند الضغط في أي مكان فارغ بالخلفية السوداء
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
        lightbox.style.display = 'none';
    }
});