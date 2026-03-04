let testimonials = document.querySelectorAll(".testimonial");
let i = 0;

setInterval(() => {
    testimonials[i].classList.remove("active");
    i = (i + 1) % testimonials.length;
    testimonials[i].classList.add("active");
}, 4000);

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let name = this.elements[0].value;
    let phone = this.elements[1].value;
    let msg = this.elements[2].value;

    let url = `https://wa.me/919328035827?text=Name:${name}%0APhone:${phone}%0ARequirement:${msg}`;
    window.open(url, '_blank');
});