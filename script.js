

document.addEventListener("DOMContentLoaded", function () {
    let currentIndex = 0;
    const slides = document.querySelector(".slides");
    const slideItems = document.querySelectorAll(".slide");
    const totalSlides = slideItems.length;

    // Pastikan elemen ditemukan
    if (!slides || slideItems.length === 0) {
        console.error("Slides tidak ditemukan!");
        return;
    }

    slides.style.width = `${totalSlides * 12.5}%`;
    slideItems.forEach(slide => slide.style.width = `${10 / totalSlides}%`);

    function nextSlide() {
        currentIndex++;
        if (currentIndex >= totalSlides) {
            currentIndex = 0;
        }
        slides.style.transition = "transform 0.5s ease-in-out";
        slides.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    setInterval(nextSlide, 5000); // Ubah slide setiap 3 detik
});

// Gmail Opening
document.addEventListener("DOMContentLoaded", function() {
    if (!localStorage.getItem("userGmail")) {
        document.getElementById("gmailModal").style.display = "flex";
    }
});

function submitGmail() {
    const gmail = document.getElementById("gmailInput").value;
    if (gmail && gmail.includes("@")) {
        localStorage.setItem("userGmail", gmail);
        document.getElementById("gmailModal").style.display = "none";
    } else {
        alert("Masukkan alamat Gmail yang valid.");
    }
}

// gmail dari console log (dev only)
    document.addEventListener("DOMContentLoaded", function() {
        const savedGmail = localStorage.getItem("userGmail");
        if (savedGmail) {
            document.getElementById("showGmail").textContent = "Gmail Anda: " + savedGmail;
        }
    });


// smooth scroll
function scrollToBottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}