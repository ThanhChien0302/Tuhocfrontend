let hienthi = document.getElementById('scroll-top');
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 150) {
        hienthi.classList.add('hienthi');
    } else {
        hienthi.classList.remove('hienthi');
    }
});