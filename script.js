document.addEventListener("DOMContentLoaded", () => {
    const videoContainer = document.getElementById("videoContainer");
    const inviteVideo = document.getElementById("inviteVideo");
    const skipVideoBtn = document.getElementById("skipVideoBtn");
    const heroReveal = document.getElementById("heroReveal");
    const royalParticles = document.getElementById("royalParticles");

    // Spawn floating royal gold sparkles on the post-video background
    function spawnRoyalParticles() {
        if (!royalParticles || royalParticles.childElementCount > 0) return;
        const count = 24;
        for (let i = 0; i < count; i++) {
            const dot = document.createElement("span");
            dot.className = "royal-particle";
            const size = (Math.random() * 5 + 3).toFixed(1);
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;
            dot.style.left = `${(Math.random() * 100).toFixed(2)}%`;
            dot.style.animationDuration = `${(Math.random() * 7 + 6).toFixed(2)}s`;
            dot.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;
            dot.style.setProperty("--drift", `${(Math.random() * 50 - 25).toFixed(0)}px`);
            royalParticles.appendChild(dot);
        }
    }

    // Function to transition from Video (slide up) to 4th-sec Frame Background + Autoscroll
    function showHeroReveal() {
        inviteVideo.pause();
        heroReveal.classList.remove("hidden");
        spawnRoyalParticles();
        videoContainer.classList.add("slide-up-exit");

        setTimeout(() => {
            videoContainer.classList.add("hidden");
        }, 900);

        // Smooth autoscroll down so content rises from bottom
        setTimeout(() => {
            const coupleSection = document.getElementById("couple");
            if (coupleSection) {
                coupleSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }, 1200);
    }

    // 1. Direct Tap/Click on Video -> Play Video
    videoContainer.addEventListener("click", (e) => {
        if (e.target === skipVideoBtn) return;
        if (inviteVideo.paused) {
            inviteVideo.play().catch(() => {
                // Fallback if browser blocks autoplay with sound
                inviteVideo.muted = true;
                inviteVideo.play();
            });
        }
    });

    // 2. When Video Completes -> Show 4th-sec Frame BG + Happy Wedding Overlay
    inviteVideo.addEventListener("ended", showHeroReveal);

    // Optional Skip Button
    skipVideoBtn.addEventListener("click", showHeroReveal);

    // 3. Scroll Reveal Animations for Sections
    const fadeElements = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    fadeElements.forEach((el) => observer.observe(el));
});

// 4. Add to Calendar (Generates & Downloads a Universal .ics Calendar File)
function addToCalendar(title, startDateTime, endDateTime, location) {
    const description =
        "You are cordially invited to celebrate the wedding festivities of Anuj & Tanvi at Shiv Vilas Resorts Pvt Ltd, Jaipur.";

    const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Anuj & Tanvi Wedding//Royal Invitation//EN",
        "BEGIN:VEVENT",
        `DTSTART:${startDateTime}`,
        `DTEND:${endDateTime}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description}`,
        `LOCATION:${location}`,
        "END:VEVENT",
        "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${title.replace(/\s+/g, "_")}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}