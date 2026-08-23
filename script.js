/* =====================================================
   DREAM HOMES JAVASCRIPT
===================================================== */


/* =====================================================
   PROPERTY SEARCH
===================================================== */

const searchButton =
    document.getElementById("searchBtn");

const locationSelect =
    document.getElementById("location");

const typeSelect =
    document.getElementById("propertyType");

const priceSelect =
    document.getElementById("priceRange");

const properties =
    document.querySelectorAll(".property-item");

const searchResult =
    document.getElementById("searchResult");


searchButton.addEventListener("click", function () {

    const location =
        locationSelect.value;

    const type =
        typeSelect.value;

    const price =
        priceSelect.value;


    let found = 0;


    properties.forEach(function (property) {

        const propertyLocation =
            property.dataset.location;

        const propertyType =
            property.dataset.type;

        const propertyPrice =
            Number(property.dataset.price);


        let show = true;


        /* Location */

        if (
            location !== "" &&
            location !== propertyLocation
        ) {

            show = false;

        }


        /* Property type */

        if (
            type !== "" &&
            type !== propertyType
        ) {

            show = false;

        }


        /* Price */

        if (price !== "") {

            const range =
                price.split("-");

            const minimum =
                Number(range[0]);

            const maximum =
                Number(range[1]);


            if (
                propertyPrice < minimum ||
                propertyPrice > maximum
            ) {

                show = false;

            }

        }


        /* Display */

        if (show) {

            property.style.display =
                "block";

            found++;

        } else {

            property.style.display =
                "none";

        }

    });


    /* Result message */

    if (found > 0) {

        searchResult.textContent =
            `${found} property found.`;

        searchResult.className =
            "text-success text-center mt-4 fw-bold";

    } else {

        searchResult.textContent =
            "No property found. Try different search options.";

        searchResult.className =
            "text-danger text-center mt-4 fw-bold";

    }

});


/* =====================================================
   VIEW DETAILS
===================================================== */

const detailButtons =
    document.querySelectorAll(".view-details");


const modal =
    new bootstrap.Modal(
        document.getElementById("propertyModal")
    );


const modalTitle =
    document.getElementById("modalTitle");


const modalDescription =
    document.getElementById("modalDescription");


detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const property =
            button.dataset.property;


        modalTitle.textContent =
            property;


        if (property === "Luxury Villa") {

            modalDescription.textContent =
                "Luxury Villa located in Faisal Town, Islamabad. " +
                "This property includes 10 bedrooms and 4 bathrooms " +
                "with premium facilities.";

        }


        else if (property === "Modern Apartment") {

            modalDescription.textContent =
                "Modern Apartment located in Bahria Town Phase 8, " +
                "Rawalpindi. It includes 3 bedrooms and 2 bathrooms.";

        }


        else if (property === "Family House") {

            modalDescription.textContent =
                "Family House located in Sultan Colony, Multan. " +
                "It includes 5 bedrooms and 3 bathrooms.";

        }


        modal.show();

    });

});


/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById("contactForm");


const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name =
        document.getElementById("name")
            .value
            .trim();


    const email =
        document.getElementById("email")
            .value
            .trim();


    const phone =
        document.getElementById("phone")
            .value
            .trim();


    const message =
        document.getElementById("message")
            .value
            .trim();


    /* Name */

    if (name.length < 3) {

        formMessage.textContent =
            "Please enter your full name.";

        formMessage.className =
            "text-danger mt-3 fw-bold";

        return;

    }


    /* Email */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email.";

        formMessage.className =
            "text-danger mt-3 fw-bold";

        return;

    }


    /* Phone */

    if (phone !== "") {

        const phonePattern =
            /^[0-9+\-\s]{10,15}$/;


        if (!phonePattern.test(phone)) {

            formMessage.textContent =
                "Please enter a valid phone number.";

            formMessage.className =
                "text-danger mt-3 fw-bold";

            return;

        }

    }


    /* Message */

    if (message.length < 10) {

        formMessage.textContent =
            "Please write at least 10 characters.";

        formMessage.className =
            "text-danger mt-3 fw-bold";

        return;

    }


    /* Success */

    formMessage.textContent =
        "✓ Message sent successfully!";

    formMessage.className =
        "text-success mt-3 fw-bold";


    contactForm.reset();

});


/* =====================================================
   CURRENT YEAR
===================================================== */

document.getElementById("year")
    .textContent =
    new Date().getFullYear();


/* =====================================================
   SMOOTH NAVIGATION
===================================================== */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            const targetId =
                link.getAttribute("href");


            if (
                targetId !== "#" &&
                document.querySelector(targetId)
            ) {

                event.preventDefault();


                document.querySelector(targetId)
                    .scrollIntoView({
                        behavior: "smooth"
                    });

            }

        }
    );

});