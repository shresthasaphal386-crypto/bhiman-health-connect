
// ============================================
// BHIMAN HEALTH CONNECT
// MAIN JAVASCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // ============================================
    // 1. COPYRIGHT YEAR
    // ============================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ============================================
    // 2. LANGUAGE SYSTEM
    // ============================================

    const languageBtn = document.getElementById("languageBtn");

    let currentLanguage =
        localStorage.getItem("bhimanLanguage") || "en";

    // Apply translations using data-en and data-ne.
    function changeLanguage(language) {

        currentLanguage = language;

        // Update page language.
        document.documentElement.lang = language;

        // Translate normal text.
        document.querySelectorAll("[data-en][data-ne]").forEach(function (element) {

            element.textContent =
                element.getAttribute("data-" + language);

        });

        // Translate placeholders.
        document.querySelectorAll("[data-en-placeholder][data-ne-placeholder]")
            .forEach(function (element) {

                element.placeholder =
                    element.getAttribute("data-" + language + "-placeholder");

            });

        // Translate document title.
        const pageTitle = document.querySelector("title");

        if (pageTitle &&
            pageTitle.hasAttribute("data-en") &&
            pageTitle.hasAttribute("data-ne")) {

            pageTitle.textContent =
                pageTitle.getAttribute("data-" + language);

        }

        // Update language button.
        if (languageBtn) {
            languageBtn.textContent =
                language === "en" ? "नेपाली" : "English";
        }

        // Save selected language.
        localStorage.setItem("bhimanLanguage", language);
    }

    // Load saved language on every page.
    changeLanguage(currentLanguage);

    // Switch between English and Nepali.
    if (languageBtn) {

        languageBtn.addEventListener("click", function () {

            const newLanguage =
                currentLanguage === "en" ? "ne" : "en";

            changeLanguage(newLanguage);

        });

    }


    // ============================================
    // 3. APPOINTMENT FORM
    // ============================================

    const appointmentForm =
        document.getElementById("appointmentForm");

    const appointmentMessage =
        document.getElementById("appointmentMessage");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (appointmentMessage) {

                appointmentMessage.textContent =
                    currentLanguage === "ne"
                        ? "तपाईंको फारम जाँच गरिएको छ। अनलाइन आवेदन सेवा अझै जोडिएको छैन।"
                        : "Your form has been checked. Online submission is not connected yet.";

            }

            appointmentForm.reset();

        });

    }


    // ============================================
    // 4. CONTACT FORM
    // ============================================

    const contactForm =
        document.getElementById("contactForm");

    const contactStatus =
        document.getElementById("contactStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (contactStatus) {

                contactStatus.textContent =
                    currentLanguage === "ne"
                        ? "तपाईंको सन्देश जाँच गरिएको छ। सन्देश पठाउने सेवा अझै जोडिएको छैन।"
                        : "Your message has been checked. Message delivery is not connected yet.";

            }

            contactForm.reset();

        });

    }


    // ============================================
    // 5. REVIEW AND COMMUNITY FEEDBACK
    // ============================================

    const reviewForm =
        document.getElementById("reviewForm");

    const reviewStatus =
        document.getElementById("reviewStatus");

    const reviewsList =
        document.getElementById("reviewsList");


    if (reviewForm && reviewsList) {

        function displayReviews() {

            const reviews = JSON.parse(
                localStorage.getItem("bhimanReviews") || "[]"
            );

            reviewsList.innerHTML = "";

            if (reviews.length === 0) {

                const emptyMessage = document.createElement("p");

                emptyMessage.textContent =
                    currentLanguage === "ne"
                        ? "अहिलेसम्म कुनै समीक्षा पेश गरिएको छैन।"
                        : "No reviews have been submitted yet.";

                reviewsList.appendChild(emptyMessage);

                return;
            }

            reviews.forEach(function (review) {

                const card = document.createElement("div");
                card.className = "review-card";

                const name = document.createElement("h3");
                name.textContent = review.name;

                const rating = document.createElement("p");

                rating.textContent =
                    (currentLanguage === "ne" ? "रेटिङ: " : "Rating: ") +
                    review.rating + "/5";

                const feedbackType = document.createElement("p");

                feedbackType.textContent =
                    (currentLanguage === "ne"
                        ? "प्रतिक्रियाको प्रकार: "
                        : "Feedback Type: ") +
                    (review.feedbackType || "General Review");

                const message = document.createElement("p");
                message.textContent = review.message;

                card.append(name, rating, feedbackType, message);

                reviewsList.appendChild(card);

            });

        }

        displayReviews();


        // Submit review.
        reviewForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("reviewName").value.trim();

            const rating =
                document.getElementById("rating").value;

            const feedbackTypeElement =
                document.getElementById("feedbackType");

            const feedbackType = feedbackTypeElement
                ? feedbackTypeElement.value
                : "General Review";

            const message =
                document.getElementById("reviewMessage").value.trim();


            if (!name || !rating || !feedbackType || !message) {

                if (reviewStatus) {

                    reviewStatus.textContent =
                        currentLanguage === "ne"
                            ? "कृपया सबै विवरणहरू भर्नुहोस्।"
                            : "Please complete all fields.";

                }

                return;
            }


            const reviews = JSON.parse(
                localStorage.getItem("bhimanReviews") || "[]"
            );

            reviews.push({
                name: name,
                rating: rating,
                feedbackType: feedbackType,
                message: message
            });

            localStorage.setItem(
                "bhimanReviews",
                JSON.stringify(reviews)
            );


            if (reviewStatus) {

                reviewStatus.textContent =
                    currentLanguage === "ne"
                        ? "तपाईंको समीक्षा यस उपकरणमा सुरक्षित गरिएको छ।"
                        : "Your review has been saved on this device.";

            }

            reviewForm.reset();

            displayReviews();

        });

    }

});
