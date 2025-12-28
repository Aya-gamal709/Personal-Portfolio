var settingsToggle = document.querySelector("#settings-toggle")
var closeSettings = document.querySelector("#close-settings")
var settingsSidebar = document.querySelector("#settings-sidebar")
var themeToggleButton = document.querySelector("#theme-toggle-button")
var htmlTag = document.documentElement;
var sections = document.querySelectorAll("section[id]")
var navLinks = document.querySelectorAll('.nav-links a[href^="#"]')
var scrollToTop = document.querySelector("#scroll-to-top")
var fontButtons = document.querySelectorAll(".font-option")

settingsToggle.addEventListener("click", function(){
    settingsToggle.style.right = "20rem"
    settingsSidebar.classList.remove("translate-x-full")
})
closeSettings.addEventListener("click", function(){
    settingsToggle.style.right = "0"
    settingsSidebar.classList.add("translate-x-full")
})
themeToggleButton.addEventListener("click", function(){
    htmlTag.classList.toggle("dark");
    if (htmlTag.classList.contains("dark")) {
        localStorage.setItem("mode", "dark");
    } else {
        localStorage.setItem("mode", "light");
    }
})

function scrollTop() {
    if (scrollToTop) {
        window.addEventListener("scroll", function(){
            if (window.scrollY > 300) {
                scrollToTop.classList.remove("opacity-0", "invisible");
                scrollToTop.classList.add("opacity-100", "visible");
            } else {
                scrollToTop.classList.remove("opacity-100", "visible");
                scrollToTop.classList.add("opacity-0", "invisible");
            }
        });
        scrollToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
}
scrollTop();
function initScrollSpy() {
    var saveId = "";
    window.addEventListener("scroll", function () {
        sections.forEach(function (e) {
            var r = e.offsetTop;
            if (window.scrollY >= r - 100) {
                saveId = e.getAttribute("id");
            }
        });
        navLinks.forEach(function (e) {
            e.classList.remove("active");
            if (e.getAttribute("href") === "#" + saveId) {
                e.classList.add("active");
            }
        });
    });
}
initScrollSpy();

for (var i = 0; i < fontButtons.length; i++) {
    (function(button) {
        button.addEventListener("click", function() {
            var selectedFont = button.getAttribute("data-font");
            fontOption(selectedFont);
        });
    })(fontButtons[i]);
}
function fontOption(font) {
    document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    document.body.classList.add("font-" + font);
    for (var i = 0; i < fontButtons.length; i++) {
        var button = fontButtons[i];
        if (button.getAttribute("data-font") === font) {
            button.classList.add("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
            button.classList.remove("border-slate-200", "dark:border-slate-700");
        } else {
            button.classList.remove("active", "border-primary", "bg-slate-50", "dark:bg-slate-800");
            button.classList.add("border-slate-200", "dark:border-slate-700");
        }
    }
    localStorage.setItem("selectedFont", font);
}
var savedFont = localStorage.getItem("selectedFont") || "tajawal"; 
fontOption(savedFont);

function changeThemeColors(primaryColor, secondaryColor, accentColor) {
    document.documentElement.style.setProperty("--color-primary", primaryColor);
    document.documentElement.style.setProperty("--color-secondary", secondaryColor);
    document.documentElement.style.setProperty("--color-accent", accentColor);
    var elements = document.querySelectorAll('[class*="from-primary"], [class*="to-secondary"], [class*="from-secondary"]');
    for (var i = 0; i < elements.length; i++) {
        elements[i].offsetHeight;
    }
    updateGradients(primaryColor, secondaryColor);
}

function updateGradients(primaryColor, secondaryColor) {
    var gradientElements = document.querySelectorAll('[style*="linear-gradient"]');
    for (var i = 0; i < gradientElements.length; i++) {
        var element = gradientElements[i];
        var background = element.style.background;
        if (background && background.indexOf("linear-gradient") !== -1) {
            var oldGradient = /linear-gradient\([^)]+\)/;
            var newGradient = "linear-gradient(135deg, " + primaryColor + ", " + secondaryColor + ")";
            element.style.background = background.replace(oldGradient, newGradient);
        }
    }
}

function selectTheme(button) {
    var primary = button.getAttribute("data-primary");
    var secondary = button.getAttribute("data-secondary");
    changeThemeColors(primary, secondary, primary);
    localStorage.setItem("selectedTheme",
        JSON.stringify({
            primary: primary,
            secondary: secondary,
            accent: primary
        })
    );
    var buttons = document.querySelectorAll("#theme-colors-grid button");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white",
            "dark:ring-offset-slate-900"
        );
    }
    button.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
    );
}

function loadSavedTheme() {
    var savedTheme = localStorage.getItem("selectedTheme");
    if (savedTheme === null) {
        return;
    }
    var themeData = JSON.parse(savedTheme);
    if (!themeData) {
        return;
    }
    var primary = themeData.primary;
    var secondary = themeData.secondary;
    var accent = themeData.accent || primary;
    changeThemeColors(primary, secondary, accent);
    var buttons = document.querySelectorAll("#theme-colors-grid button");
    for (var i = 0; i < buttons.length; i++) {
        if (
            buttons[i].getAttribute("data-primary") === primary && buttons[i].getAttribute("data-secondary") === secondary
        ) {
            buttons[i].classList.add(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white",
                "dark:ring-offset-slate-900"
            );
        }
    }
}
document.addEventListener("DOMContentLoaded", function () {
    loadSavedTheme();
});


var defaultFont = "tajawal";
var defaultTheme = {
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#6366f1",
    font: "'Tajawal', sans-serif"
};
function resetSettings() {
    localStorage.removeItem("selectedTheme");
    localStorage.removeItem("selectedFont");
    changeThemeColors(
        defaultTheme.primary,
        defaultTheme.secondary,
        defaultTheme.accent
    );
    fontOption(defaultFont);
    var themeButtons = document.querySelectorAll("#theme-colors-grid button");
    for (var i = 0; i < themeButtons.length; i++) {
        var btn = themeButtons[i];
        btn.classList.remove(
            "ring-2",
            "ring-primary",
            "ring-offset-2",
            "ring-offset-white",
            "dark:ring-offset-slate-900"
        );
        if (
            btn.getAttribute("data-primary") === defaultTheme.primary &&
            btn.getAttribute("data-secondary") === defaultTheme.secondary
        ) {
            btn.classList.add(
                "ring-2",
                "ring-primary",
                "ring-offset-2",
                "ring-offset-white",
                "dark:ring-offset-slate-900"
            );
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var resetBtn = document.getElementById("reset-settings");
    if (resetBtn) {
        resetBtn.addEventListener("click", resetSettings);
    }
});

var allBtn = document.querySelector('.portfolio-filter[data-filter="all"]');
var webBtn = document.querySelector('.portfolio-filter[data-filter="web"]');
var appBtn = document.querySelector('.portfolio-filter[data-filter="app"]');
var designBtn = document.querySelector('.portfolio-filter[data-filter="design"]');
var ecommerceBtn = document.querySelector('.portfolio-filter[data-filter="ecommerce"]');
function portfolioFilter() {
    var filters = document.querySelectorAll(".portfolio-filter");
    var items = document.querySelectorAll(".portfolio-item");
    if (filters.length === 0 || items.length === 0) {
        return;
    }
    for (var i = 0; i < filters.length; i++) {
        (function (index) {
            filters[index].addEventListener("click", function () {
                var filterValue = filters[index].getAttribute("data-filter");
                for (var j = 0; j < filters.length; j++) {
                    filters[j].classList.remove(
                        "active",
                        "bg-linear-to-r",
                        "from-primary",
                        "to-secondary",
                        "text-white",
                        "shadow-lg",
                        "shadow-primary/50"
                    );
                    filters[j].classList.add(
                        "bg-white",
                        "dark:bg-slate-800",
                        "text-slate-600",
                        "dark:text-slate-300",
                        "border",
                        "border-slate-300",
                        "dark:border-slate-700"
                    );
                }
                filters[index].classList.remove(
                    "bg-white",
                    "dark:bg-slate-800",
                    "text-slate-600",
                    "dark:text-slate-300",
                    "border",
                    "border-slate-300",
                    "dark:border-slate-700"
                );
                filters[index].classList.add(
                    "active",
                    "bg-linear-to-r",
                    "from-primary",
                    "to-secondary",
                    "text-white",
                    "shadow-lg",
                    "shadow-primary/50"
                );
                for (var k = 0; k < items.length; k++) {
                    var category = items[k].getAttribute("data-category");
                    if (filterValue === "all" || category === filterValue) {
                        items[k].style.display = "block";
                    } else {
                        items[k].style.display = "none";
                    }
                }
            });
        })(i);
    }
    
}
portfolioFilter();

function initTestimonialsCarousel() {
    var carousel = document.getElementById("testimonials-carousel");
    var prevButton = document.getElementById("prev-testimonial");
    var nextButton = document.getElementById("next-testimonial");
    var indicators = document.querySelectorAll(".carousel-indicator");
    var cards = document.querySelectorAll(".testimonial-card");
    if (!carousel || !prevButton || !nextButton || cards.length === 0) {
        return;
    }
    var currentIndex = 0;
    var totalCards = cards.length;
    var visibleCards = getVisibleCards();
    var maxIndex = totalCards - visibleCards;
    function getVisibleCards() {
        if (window.innerWidth < 640) {
            return 1;
        } else if (window.innerWidth < 1024) {
            return 2;
        } else {
            return 3;
        }
    }
    function updateCarousel() {
        visibleCards = getVisibleCards();
        maxIndex = totalCards - visibleCards;
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        if (currentIndex < 0) {
            currentIndex = 0;
        }
        var movePercent = 100 / visibleCards;
        carousel.style.transform =
            "translateX(" + (currentIndex * movePercent) + "%)";
        for (var i = 0; i < indicators.length; i++) {
            if (i === currentIndex) {
                indicators[i].classList.add("active", "bg-accent", "scale-125");
                indicators[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
            } else {
                indicators[i].classList.remove("active", "bg-accent", "scale-125");
                indicators[i].classList.add("bg-slate-400", "dark:bg-slate-600");
            }
        }
    }
    function nextSlide() {
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    }
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex;
        }
        updateCarousel();
    }
    function goToSlide(index) {
        if (index >= 0 && index <= maxIndex) {
            currentIndex = index;
            updateCarousel();
        }
    }
    nextButton.onclick = function () {
        nextSlide();
    };
    prevButton.onclick = function () {
        prevSlide();
    };
    for (var j = 0; j < indicators.length; j++) {
        (function (index) {
            indicators[index].onclick = function () {
                goToSlide(index);
            };
        })(j);
    }
    window.onresize = function () {
        updateCarousel();
    };
    updateCarousel();
}
initTestimonialsCarousel();
