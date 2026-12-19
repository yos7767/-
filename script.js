// الساعة
function updateClock() {
    const now = new Date();

    document.getElementById("clock").innerHTML =
        now.toLocaleDateString("ar-SA") + "<br>" +
        now.toLocaleTimeString("ar-SA");
}

setInterval(updateClock, 1000);
updateClock();

// اختيار الهواية
const select = document.getElementById("hobby-select");
const result = document.getElementById("hobby-result");
const photo = document.getElementById("hobby-photo");

const hobbyImages = {
    "الأنمي": "yos.JPG",
    "الألعاب": "IMG_4888.JPG",
    "كرة القدم": "Football",
    "السباحة": "Swimming.JPG",
    "الأفلام": "Movie.JPG",
    "فورمولا 1": "F1"
};

select.addEventListener("change", function () {
    const hobby = this.value;

    if (hobby === "") {
        result.textContent = "ما اخترت هوايتك إلى الآن";
        photo.style.display = "none";
        return;
    }

    result.textContent = "هوايتك المختارة: " + hobby;
    photo.src = hobbyImages[hobby];
    photo.alt = hobby;
    photo.style.display = "block";
});
