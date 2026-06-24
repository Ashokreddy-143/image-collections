// script.js

let images = document.querySelectorAll(".gallery img");

let popup = document.getElementById("popup");

let popupImage = document.getElementById("popupImage");

let closeBtn = document.getElementById("closeBtn");



/* Popup */

images.forEach(function(image) {

    image.addEventListener("click", function() {

        popup.style.display = "flex";

        popupImage.src = image.src;

    });

});



closeBtn.addEventListener("click", function() {

    popup.style.display = "none";

});



/* Buttons */

let allBtn = document.getElementById("allBtn");

let natureBtn = document.getElementById("natureBtn");

let carsBtn = document.getElementById("carsBtn");

let animalsBtn = document.getElementById("animalsBtn");

let cityBtn = document.getElementById("cityBtn");



/* All */

allBtn.addEventListener("click", function() {

    images.forEach(function(image) {

        image.style.display = "block";

    });

});



/* Nature */

natureBtn.addEventListener("click", function() {

    images.forEach(function(image) {

        if (image.classList.contains("nature")) {

            image.style.display = "block";

        } else {

            image.style.display = "none";

        }

    });

});



/* Cars */

carsBtn.addEventListener("click", function() {

    images.forEach(function(image) {

        if (image.classList.contains("cars")) {

            image.style.display = "block";

        } else {

            image.style.display = "none";

        }

    });

});



/* Animals */

animalsBtn.addEventListener("click", function() {

    images.forEach(function(image) {

        if (image.classList.contains("animals")) {

            image.style.display = "block";

        } else {

            image.style.display = "none";

        }

    });

});



/* City */

cityBtn.addEventListener("click", function() {

    images.forEach(function(image) {

        if (image.classList.contains("city")) {

            image.style.display = "block";

        } else {

            image.style.display = "none";

        }

    });

});