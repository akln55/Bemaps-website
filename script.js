document.addEventListener('DOMContentLoaded', () => {
    // Animasyonları tetiklemek için bir işlev
    const elements = document.querySelectorAll('.slide-up, .slide-left, .fade-in, .fade-in-up');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateX(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(element => {
        observer.observe(element);
    });

    // Randevu Formu İşlevselliği
    const form = document.getElementById('randevuFormu');
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Sayfanın yeniden yüklenmesini engelle

        // Formdan bilgileri al
        const hizmet = document.getElementById('hizmet').value;
        const aracBilgisi = document.getElementById('aracBilgisi').value;
        const adSoyad = document.getElementById('adSoyad').value;
        const telefon = document.getElementById('telefon').value;

        // Bilgileri bir e-posta formatına dönüştür
        const subject = 'Bemaps - Yeni Randevu Talebi';
        const body = `Merhaba, Yeni bir randevu talebi var.\n\n` +
                     `Hizmet: ${hizmet}\n` +
                     `Araç Bilgisi: ${aracBilgisi}\n` +
                     `Ad Soyad: ${adSoyad}\n` +
                     `Telefon: ${telefon}\n\n` +
                     `Bu randevu talebi e-posta ile gönderilmiştir.`;

        // Bir e-posta programını açacak `mailto` bağlantısı oluştur
        window.location.href = `mailto:info@bemaps.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Kullanıcıya geri bildirim ver
        alert('Randevu talebiniz başarıyla gönderildi. En kısa sürede size geri dönüş yapacağız.');
        form.reset(); // Formu sıfırla
    });
});