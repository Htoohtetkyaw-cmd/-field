function contactSeller(landName) {
    alert(`"${landName}" ကို ဝယ်လိုသူအနေနဲ့ ဆက်သွယ်ဖို့ ဖုန်းနံပါတ် - 09 667818317`);
}
function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert(`Copied: ${text}`);
    });
}

// Fade-in effect when section is visible
window.addEventListener('scroll', function() {
    const aboutSection = document.querySelector('.about-section');
    const sectionPos = aboutSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if(sectionPos < screenPos) {
        aboutSection.classList.add('show');
    }
});
function contactSeller2(mail) {
    alert(`"${mail}" ကို ဝယ်လိုသူအနေနဲ့ ဆက်သွယ်ဖို့ viber acc(09 753717611)`);}