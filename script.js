// أسماء الصور حسب ترتيب الهوايات
const hobbyImages = [
    "yos.JPG",
    "IMG_4888.JPG",
    "Football",
    "Swimming.JPG",
    "Movie.JPG",
    "F1"
];


// عناصر الموقع
const select = document.getElementById("hobby-select");
const result = document.getElementById("hobby-result");
const photo = document.getElementById("hobby-photo");

const musicPlayer = document.getElementById("music-player");
const bgMusic = document.getElementById("bg-music");
const volumeControl = document.getElementById("bg-volume");
const bgToggle = document.getElementById("bg-toggle");


// الترجمة العربية والإنجليزية
const translations = {

    ar: {
        nav: ["الرئيسية", "هواياتي", "مواقعي المفضلة", "معرض الصور", "اغنيتين مفضلة"],

        about: "من أنا؟",
        name: "يوسف حريب",
        intro: "أنا طالب أحب التقنية والألعاب والأنمي.",

        hobbies: "هواياتي",
        hobbiesDesc: "لدي الكثير من الهوايات",
        choose: "اختر هوايتك:",

        options: [
            "اختر هواية",
            "الأنمي",
            "الألعاب",
            "كرة القدم",
            "السباحة",
            "الأفلام",
            "فورمولا 1"
        ],

        noChoice: "ما اخترت هوايتك إلى الآن",
        chosen: "هوايتك المختارة: ",

        websites: "مواقعي المفضلة",
        websitesDesc: "هذه بعض المواقع اللي أحب أزورها",

        gallery: "معرض الصور",
        galleryDesc: "مجموعة من الصور المفضلة عندي",
        photos: ["الأنمي", "الألعاب", "السيارات"],

        musicTitle: "أغنيتين مفضلة",
        musicSettingsTitle: "الموسيقى الخلفية",
        musicSettingsDesc: "تحكم بمستوى الصوت",

        bgOn: "إيقاف الصوت",
        bgOff: "تشغيل الصوت"
    },


    en: {
        nav: ["Home", "My Hobbies", "Favorite Websites", "Photo Gallery", "Favorite Songs"],

        about: "Who Am I?",
        name: "Yousef Huraib",
        intro: "I am a student who loves technology, games, and anime.",

        hobbies: "My Hobbies",
        hobbiesDesc: "I have many hobbies",
        choose: "Choose your hobby:",

        options: [
            "Choose a hobby",
            "Anime",
            "Gaming",
            "Football",
            "Swimming",
            "Movies",
            "Formula 1"
        ],

        noChoice: "You haven't chosen a hobby yet",
        chosen: "Your chosen hobby: ",

        websites: "My Favorite Websites",
        websitesDesc: "These are some websites I like to visit",

        gallery: "Photo Gallery",
        galleryDesc: "A collection of my favorite pictures",
        photos: ["Anime", "Gaming", "Cars"],

        musicTitle: "My Favorite Songs",
        musicSettingsTitle: "Background Music",
        musicSettingsDesc: "Control the volume",

        bgOn: "Turn Music Off",
        bgOff: "Turn Music On"
    }
};


// حالة الموسيقى الخلفية
let backgroundEnabled = true;


// الساعة والتاريخ
function updateClock() {
    const clock = document.getElementById("clock");

    if (!clock) return;

    const now = new Date();

    const isEnglish = document.documentElement.lang === "en";
    const locale = isEnglish ? "en-US" : "ar-SA";

    clock.innerHTML =
        now.toLocaleDateString(locale) + "<br>" +
        now.toLocaleTimeString(locale);
}

updateClock();
setInterval(updateClock, 1000);


// تحديث نص زر الموسيقى
function updateBackgroundButton() {
    if (!bgToggle) return;

    const isEnglish = document.documentElement.lang === "en";
    const t = translations[isEnglish ? "en" : "ar"];

    bgToggle.textContent = backgroundEnabled ? t.bgOn : t.bgOff;
}


// تشغيل الموسيقى الخلفية
function startBackgroundMusic() {
    if (!bgMusic || !musicPlayer) return;

    if (backgroundEnabled && musicPlayer.paused) {
        bgMusic.play().catch(() => {});
    }
}
// تشغيل الموسيقى فقط أثناء فتح الموقع
if (bgMusic) {

    bgMusic.volume = 0.15;

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            bgMusic.pause();
            musicPlayer.pause();
        }

    });

    // ترجع الموسيقى الخلفية إذا أوقفت الأغنية يدوياً
    musicPlayer.addEventListener("pause", function () {
        if (!musicPlayer.ended && !document.hidden && document.hasFocus()) {
            startBackgroundMusic();
        }
    });

    window.addEventListener("pagehide", function () {
        bgMusic.pause();
        musicPlayer.pause();
    });

    document.addEventListener("pointerdown", function () {
        if (!document.hidden) {
            startBackgroundMusic();
        }
    }, { once: true });
}



// التحكم بمستوى صوت الموسيقى الخلفية
if (volumeControl && bgMusic) {
    function changeBackgroundVolume() {
        bgMusic.volume = Number(volumeControl.value) / 100;
    }

    volumeControl.addEventListener("input", changeBackgroundVolume);
    volumeControl.addEventListener("change", changeBackgroundVolume);

    changeBackgroundVolume();
}


// زر تشغيل وإيقاف الموسيقى الخلفية
function toggleBackgroundMusic() {

    if (!bgMusic) return;

    backgroundEnabled = !backgroundEnabled;

    if (backgroundEnabled) {
        startBackgroundMusic();
    } else {
        bgMusic.pause();
    }

    updateBackgroundButton();
}


// تشغيل الأغاني المفضلة
function playSong(song) {

    if (!musicPlayer || !bgMusic) return;

    // إيقاف الموسيقى الخلفية
    bgMusic.pause();

    // تشغيل الأغنية المختارة
    musicPlayer.src = song;

    musicPlayer.play().catch(() => {
        console.log("تعذر تشغيل الأغنية");
    });

}


// عند انتهاء الأغنية
if (musicPlayer) {

    musicPlayer.addEventListener("ended", function () {

        // إعادة الموسيقى الخلفية إذا كانت مفعلة
        startBackgroundMusic();

    });

}


// اختيار الهواية وعرض الصورة
if (select && result && photo) {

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

}


// تغيير اللغة
function changeLanguage() {

    const isEnglish = document.documentElement.lang !== "en";

    const lang = isEnglish ? "en" : "ar";
    const t = translations[lang];

    // تغيير اتجاه الصفحة
    document.documentElement.lang = lang;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";


    // زر اللغة
    document.getElementById("language-btn").textContent =
        isEnglish ? "العربية" : "English";


    // القائمة العلوية
    document.querySelectorAll(".navbar a").forEach((link, i) => {

        link.textContent = t.nav[i];

    });


    // قسم من أنا
    document.querySelector("#home h1").textContent = t.about;
    document.querySelector("#home h2").textContent = t.name;
    document.querySelector("#home p").textContent = t.intro;


    // قسم الهوايات
    document.querySelector("#anime h2").textContent = t.hobbies;
    document.querySelector("#anime > p").textContent = t.hobbiesDesc;
    document.querySelector("#anime label").textContent = t.choose;


    // أسماء صور الهوايات
    document.querySelectorAll(".hobby-images p").forEach((p, i) => {

        p.textContent = t.options[i + 1];

    });


    // قائمة اختيار الهوايات
    if (select) {

        select.querySelectorAll("option").forEach((option, i) => {

            option.textContent = t.options[i];

        });

        const index = select.selectedIndex - 1;

        if (index < 0) {

            result.textContent = t.noChoice;

        } else {

            result.textContent = t.chosen + t.options[index + 1];

        }

        if (index >= 0 && photo) {
            photo.alt = t.options[index + 1];
        }

    }


    // قسم المواقع المفضلة
    document.querySelector("#favs h2").textContent = t.websites;
    document.querySelector("#favs > p").textContent = t.websitesDesc;


    // معرض الصور
    document.querySelector("#gallery h2").textContent = t.gallery;
    document.querySelector("#gallery > p").textContent = t.galleryDesc;

    document.querySelectorAll(".gallery .photo p").forEach((p, i) => {

        p.textContent = t.photos[i];

    });


    // قسم الأغاني
    document.querySelector(".music-card h2").textContent = t.musicTitle;


    // بطاقة الموسيقى الخلفية
    document.querySelector(".music-info h3").textContent =
        t.musicSettingsTitle;

    document.querySelector(".music-info p").textContent =
        t.musicSettingsDesc;


    // تحديث زر الموسيقى
    updateBackgroundButton();


    // تحديث الساعة
    updateClock();

}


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


// تحديث زر الموسيقى عند فتح الموقع
updateBackgroundButton();