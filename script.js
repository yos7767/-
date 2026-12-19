
// أسماء الصور حسب ترتيب الهوايات
const hobbyImages = [
    "yos.JPG",
    "IMG_4888.JPG",
    "Football",
    "Swimming.JPG",
    "Movie.JPG",
    "F1"
];

// الساعة
function updateClock() {
    const now = new Date();
    const isEnglish = document.documentElement.lang === "en";
    const locale = isEnglish ? "en-US" : "ar-SA";

    document.getElementById("clock").innerHTML =
        now.toLocaleDateString(locale) + "<br>" +
        now.toLocaleTimeString(locale);
}

setInterval(updateClock, 1000);
updateClock();


// عناصر اختيار الهواية
const select = document.getElementById("hobby-select");
const result = document.getElementById("hobby-result");
const photo = document.getElementById("hobby-photo");


// الترجمة
const translations = {
    ar: {
        nav: ["الرئيسية", "هواياتي", "مواقعي المفضلة", "معرض الصور"],
        about: "من أنا؟",
        name: "يوسف حريب",
        intro: "أنا طالب أحب التقنية والألعاب والأنمي.",
        hobbies: "هواياتي",
        hobbiesDesc: "لدي الكثير من الهوايات",
        choose: "اختر هوايتك:",
        options: ["اختر هواية", "الأنمي", "الألعاب", "كرة القدم", "السباحة", "الأفلام", "فورمولا 1"],
        noChoice: "ما اخترت هوايتك إلى الآن",
        chosen: "هوايتك المختارة: ",
        websites: "مواقعي المفضلة",
        websitesDesc: "هذه بعض المواقع اللي أحب أزورها",
        gallery: "معرض الصور",
        galleryDesc: "مجموعة من الصور المفضلة عندي",
        photos: ["الأنمي", "الألعاب", "السيارات"]
    },

    en: {
        nav: ["Home", "My Hobbies", "Favorite Websites", "Photo Gallery"],
        about: "Who Am I?",
        name: "Yousef Huraib",
        intro: "I am a student who loves technology, games, and anime.",
        hobbies: "My Hobbies",
        hobbiesDesc: "I have many hobbies",
        choose: "Choose your hobby:",
        options: ["Choose a hobby", "Anime", "Gaming", "Football", "Swimming", "Movies", "Formula 1"],
        noChoice: "You haven't chosen a hobby yet",
        chosen: "Your chosen hobby: ",
        websites: "My Favorite Websites",
        websitesDesc: "These are some websites I like to visit",
        gallery: "Photo Gallery",
        galleryDesc: "A collection of my favorite pictures",
        photos: ["Anime", "Gaming", "Cars"]
    }
};


// تغيير اللغة
function changeLanguage() {
    const isEnglish = document.documentElement.lang !== "en";
    const lang = isEnglish ? "en" : "ar";
    const t = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";

    document.getElementById("language-btn").textContent =
        isEnglish ? "العربية" : "English";

    // القائمة
    document.querySelectorAll(".navbar a").forEach((link, i) => {
        link.textContent = t.nav[i];
    });

    // من أنا
    document.querySelector("#home h1").textContent = t.about;
    document.querySelector("#home h2").textContent = t.name;
    document.querySelector("#home p").textContent = t.intro;

    // الهوايات
    document.querySelector("#anime h2").textContent = t.hobbies;
    document.querySelector("#anime > p").textContent = t.hobbiesDesc;
    document.querySelector("#anime label").textContent = t.choose;

    document.querySelectorAll(".hobby-images p").forEach((p, i) => {
        p.textContent = t.options[i + 1];
    });

    // خيارات القائمة
    select.querySelectorAll("option").forEach((option, i) => {
        option.textContent = t.options[i];
    });

    // المواقع
    document.querySelector("#favs h2").textContent = t.websites;
    document.querySelector("#favs > p").textContent = t.websitesDesc;

    // معرض الصور
    document.querySelector("#gallery h2").textContent = t.gallery;
    document.querySelector("#gallery > p").textContent = t.galleryDesc;

    document.querySelectorAll(".gallery .photo p").forEach((p, i) => {
        p.textContent = t.photos[i];
    });

    // تحديث رسالة الهواية
    const index = select.selectedIndex - 1;

    if (index < 0) {
        result.textContent = t.noChoice;
    } else {
        result.textContent = t.chosen + t.options[index + 1];
    }

    updateClock();
}


// اختيار الهواية وعرض الصورة
select.addEventListener("change", function () {
    const index = this.selectedIndex - 1;
    const isEnglish = document.documentElement.lang === "en";
    const t = translations[isEnglish ? "en" : "ar"];

    if (index < 0) {
        result.textContent = t.noChoice;
        photo.style.display = "none";
        return;
    }

    result.textContent = t.chosen + t.options[index + 1];

    photo.src = hobbyImages[index];
    photo.alt = t.options[index + 1];
    photo.style.display = "block";
});



// ظهور العناصر تدريجياً عند النزول
const revealItems = document.querySelectorAll(
    "#clock, .about-card, .hobbies-card, .websites-card, .gallery-card, .photo"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => {
        item.classList.add("reveal");
        observer.observe(item);
    });
}