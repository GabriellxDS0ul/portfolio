// LANGUAGE SWITCHER

const languageButton = document.getElementById("languageButton");

let currentLanguage = "pt";

languageButton.addEventListener("click", function () {

    currentLanguage = currentLanguage === "pt" ? "en" : "pt";

    document.documentElement.lang =
        currentLanguage === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-pt][data-en]")
        .forEach(element => {

            element.textContent =
                element.getAttribute(`data-${currentLanguage}`);

        });

    languageButton.textContent =
        currentLanguage === "pt" ? "EN" : "PT";

});


// MOBILE MENU

const menuButton = document.getElementById("menuButton");

const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("active");

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll(".navigation a").forEach(link => {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");

    });

});