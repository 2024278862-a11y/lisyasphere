
document.addEventListener("DOMContentLoaded", () => {
    initMovingClock();
    initRevealAnimations();
    initHeroParallax();
    initMobileNav();
    initMusicPlayer();
});

/* 1. Jam Bergerak Masa Nyata (HH:MM:SS) & Ucapan Automatik */
function initMovingClock() {
    const greetingEl = document.getElementById("liveGreeting");
    const dateEl = document.getElementById("liveDate");
    const clockEl = document.getElementById("movingClock");

    function updateClock() {
        const now = new Date();
        const hours = now.getHours();

        let greeting = "WELCOME TO LISYASPHERE";
        if (hours < 12) {
            greeting = "GOOD MORNING";
        } else if (hours < 18) {
            greeting = "GOOD AFTERNOON";
        } else {
            greeting = "GOOD EVENING";
        }

        const formattedDate = now
            .toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            })
            .toUpperCase();

        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        const colon = now.getSeconds() % 2 === 0 ? ":" : " ";

        if (greetingEl) greetingEl.textContent = greeting;
        if (dateEl) dateEl.textContent = formattedDate;
        if (clockEl) clockEl.textContent = `${hh}${colon}${mm}${colon}${ss}`;
    }

    updateClock();
    setInterval(updateClock, 1000);
}

/* 2. Smooth Scroll Reveal */
function initRevealAnimations() {
    const items = document.querySelectorAll(".reveal-up");
    if (!("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    items.forEach((el, idx) => {
        el.style.transitionDelay = `${Math.min((idx % 3) * 80, 240)}ms`;
        observer.observe(el);
    });
}

/* 3. Subtle Hero Parallax */
function initHeroParallax() {
    const badge = document.querySelector(".parallax-slow");
    const portrait = document.querySelector(".parallax-medium");

    window.addEventListener(
        "scroll",
        () => {
            const y = window.scrollY;
            if (y > 900) return;
            if (badge) badge.style.transform = `translateY(${y * 0.08}px)`;
            if (portrait) portrait.style.transform = `translateY(${y * 0.04}px)`;
        },
        { passive: true }
    );
}

/* 4. Mobile Navigation */
function initMobileNav() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navLinks");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });
}
/* 5. Favourite Song Interactive Player */
function initMusicPlayer() {
    const audio = document.getElementById("favAudioPlayer");
    const playBtn = document.getElementById("playPauseBtn");
    const playIcon = document.getElementById("playIcon");
    const vinyl = document.getElementById("vinylDisc");
    const progressContainer = document.getElementById("progressContainer");
    const progressBar = document.getElementById("progressBar");
    const currentTimeEl = document.getElementById("currentTime");
    const totalDurationEl = document.getElementById("totalDuration");

    if (!audio || !playBtn) return;

    function formatSeconds(sec) {
        if (isNaN(sec)) return "0:00";
        const mins = Math.floor(sec / 60);
        const secs = Math.floor(sec % 60);
        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    }

    audio.addEventListener("loadedmetadata", () => {
        if (totalDurationEl) totalDurationEl.textContent = formatSeconds(audio.duration);
    });

    playBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            playIcon.innerHTML = "&#10074;&#10074;";
            if (vinyl) vinyl.classList.add("is-playing");
        } else {
            audio.pause();
            playIcon.innerHTML = "&#9654;";
            if (vinyl) vinyl.classList.remove("is-playing");
        }
    });

    audio.addEventListener("timeupdate", () => {
        if (!audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (currentTimeEl) currentTimeEl.textContent = formatSeconds(audio.currentTime);
    });

    audio.addEventListener("ended", () => {
        playIcon.innerHTML = "&#9654;";
        if (vinyl) vinyl.classList.remove("is-playing");
        if (progressBar) progressBar.style.width = "0%";
    });

    if (progressContainer) {
        progressContainer.addEventListener("click", (e) => {
            if (!audio.duration) return;
            const rect = progressContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            audio.currentTime = (clickX / rect.width) * audio.duration;
        });
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-pill");
    const galleryCards = document.querySelectorAll(".gallery-card");

    if (filterButtons.length && galleryCards.length) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const selected = btn.getAttribute("data-filter");
                galleryCards.forEach((card) => {
                    const cat = card.getAttribute("data-category");
                    if (selected === "all" || cat === selected) {
                        card.classList.remove("is-hidden");
                    } else {
                        card.classList.add("is-hidden");
                    }
                });
            });
        });
    }

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxVideo = document.getElementById("lightboxVideo");
    const lightboxCat = document.getElementById("lightboxCat");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && galleryCards.length) {
        galleryCards.forEach((card) => {
            const cardVideo = card.querySelector("video");

            if (cardVideo) {
                card.addEventListener("mouseenter", () => cardVideo.play().catch(() => {}));
                card.addEventListener("mouseleave", () => {
                    cardVideo.pause();
                    cardVideo.currentTime = 0;
                });
            }

            card.addEventListener("click", () => {
                const img = card.querySelector("img");
                const video = card.querySelector("video");

                if (video) {
                    lightboxImg.style.display = "none";
                    lightboxVideo.style.display = "block";
                    lightboxVideo.src = video.currentSrc || video.getAttribute("src");
                    lightboxVideo.play().catch(() => {});
                } else if (img && img.style.display !== "none") {
                    lightboxVideo.pause();
                    lightboxVideo.style.display = "none";
                    lightboxImg.style.display = "block";
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt;
                } else {
                    return;
                }

                lightboxCat.textContent = card.querySelector(".gallery-cat-badge")?.textContent || "";
                lightboxTitle.textContent = card.querySelector("h3")?.textContent || "";
                lightboxDesc.textContent = card.querySelector("p")?.textContent || "";
                lightbox.classList.add("open");
                lightbox.setAttribute("aria-hidden", "false");
            });
        });

        const closeBox = () => {
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            if (lightboxVideo) {
                lightboxVideo.pause();
                lightboxVideo.removeAttribute("src");
            }
        };

        lightboxClose?.addEventListener("click", closeBox);
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeBox();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && lightbox.classList.contains("open")) closeBox();
        });
    }
});
(function initLiveClock() {
    const clockEl = document.getElementById("liveClock");
    if (!clockEl) return;

    function updateTime() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        clockEl.textContent = `${hh} ${mm} ${ss}`;
    }

    updateTime();
    setInterval(updateTime, 1000);
})();

document.addEventListener("DOMContentLoaded", () => {
    const artistList = [
        "images/artist-1.jpg",
        "images/artist-2.jpg",
        "images/artist-3.jpg"
    ];

    const movieList = [
        "images/movie-1.jpg",
        "images/movie-2.jpg",
        "images/movie-3.jpg"
    ];

    document.querySelectorAll("[data-artist-index]").forEach((card) => {
        card.addEventListener("click", () => {
            const idx = Number(card.dataset.artistIndex);
            const target = artistList[idx];
            if (target) {
                window.open(target, "_blank", "noopener,noreferrer");
            }
        });
    });

    document.querySelectorAll("[data-movie-index]").forEach((card) => {
        card.addEventListener("click", () => {
            const idx = Number(card.dataset.movieIndex);
            const target = movieList[idx];
            if (target) {
                window.open(target, "_blank", "noopener,noreferrer");
            }
        });
    });
});
(function startLiveClock() {
    const el = document.getElementById("liveClock");
    if (!el) return;

    const update = () => {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        el.textContent = `${hh} ${mm} ${ss}`;
    };

    update();
    setInterval(update, 1000);
})();

document.addEventListener("DOMContentLoaded", () => {
    const kpopImages = [
        "images/kpop-artist-1.jpg",
        "images/kpop-artist-2.jpg",
        "images/kpop-artist-3.jpg"
    ];

    const movieImages = [
        "images/fav-movie-1.jpg",
        "images/fav-movie-2.jpg",
        "images/fav-movie-3.jpg"
    ];

    document.querySelectorAll("[data-kpop-idx]").forEach((card) => {
        card.addEventListener("click", () => {
            const target = kpopImages[Number(card.dataset.kpopIdx)];
            if (target) window.open(target, "_blank", "noopener,noreferrer");
        });
    });

    document.querySelectorAll("[data-movie-idx]").forEach((card) => {
        card.addEventListener("click", () => {
            const target = movieImages[Number(card.dataset.movieIdx)];
            if (target) window.open(target, "_blank", "noopener,noreferrer");
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const artistPics = [
        "images/fav-artist-1.jpg",
        "images/fav-artist-2.jpg",
        "images/fav-artist-3.jpg"
    ];

    const moviePics = [
        "images/fav-movie-1.jpg",
        "images/fav-movie-2.jpg",
        "images/fav-movie-3.jpg"
    ];

    document.querySelectorAll("[data-artist-pic]").forEach((card) => {
        card.addEventListener("click", () => {
            const idx = Number(card.dataset.artistPic);
            if (artistPics[idx]) {
                window.open(artistPics[idx], "_blank", "noopener,noreferrer");
            }
        });
    });

    document.querySelectorAll("[data-movie-pic]").forEach((card) => {
        card.addEventListener("click", () => {
            const idx = Number(card.dataset.moviePic);
            if (moviePics[idx]) {
                window.open(moviePics[idx], "_blank", "noopener,noreferrer");
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("favFullscreenModal");
    if (!modal) return;

    const fsTitle = document.getElementById("favFsTitle");
    const fsImg = document.getElementById("favFsImg");
    const fsEmpty = document.getElementById("favFsEmpty");
    const fsEmptyTitle = document.getElementById("favFsEmptyTitle");
    const fsEmptyPath = document.getElementById("favFsEmptyPath");
    const prevBtn = document.getElementById("favFsPrev");
    const nextBtn = document.getElementById("favFsNext");
    const closeBtn = document.getElementById("favFsClose");

    const groups = {
        kpop: Array.from(document.querySelectorAll('.js-fav-fullscreen[data-fav-group="kpop"]')),
        movie: Array.from(document.querySelectorAll('.js-fav-fullscreen[data-fav-group="movie"]'))
    };

    let activeItems = [];
    let currentIndex = 0;

    function renderModal(index) {
        if (!activeItems.length) return;
        currentIndex = (index + activeItems.length) % activeItems.length;
        const card = activeItems[currentIndex];
        const title = card.dataset.favTitle || "Preview";
        const src = card.dataset.favSrc || "";

        fsTitle.textContent = title;
        fsEmpty.style.display = "none";
        fsImg.style.display = "block";
        fsImg.alt = title;
        fsImg.src = src;

        fsImg.onerror = () => {
            fsImg.style.display = "none";
            fsEmpty.style.display = "block";
            fsEmptyTitle.textContent = title;
            fsEmptyPath.textContent = src;
        };
    }

    document.querySelectorAll(".js-fav-fullscreen").forEach((card) => {
        card.addEventListener("click", () => {
            const groupName = card.dataset.favGroup;
            const list = groups[groupName] || [];
            if (!list.length) return;
            activeItems = list;
            renderModal(Number(card.dataset.favIdx) || 0);
            modal.classList.add("is-open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    function closeModal() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
    }

    prevBtn?.addEventListener("click", () => renderModal(currentIndex - 1));
    nextBtn?.addEventListener("click", () => renderModal(currentIndex + 1));
    closeBtn?.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (!modal.classList.contains("is-open")) return;
        if (e.key === "Escape") closeModal();
        if (e.key === "ArrowLeft") renderModal(currentIndex - 1);
        if (e.key === "ArrowRight") renderModal(currentIndex + 1);
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const frameTrigger = document.getElementById("familyFrameTrigger");
    const portraitImg = document.getElementById("familyPortraitImg");
    if (!frameTrigger || !portraitImg) return;

    frameTrigger.addEventListener("click", () => {
        const src = portraitImg.getAttribute("src");
        if (!src) return;
        window.open(src, "_blank", "noopener,noreferrer");
    });
});