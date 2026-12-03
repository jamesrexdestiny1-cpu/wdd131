
/* =========================================================
   DISCOVER NIGERIA
   Main JavaScript File

   This file provides:
   1. Mobile navigation functionality.
   2. Dynamic copyright year.
   3. Last modified date.
   4. Visitor feedback processing.
   5. Feedback storage using localStorage.
   6. Feedback statistics and personalised messages.
   ========================================================= */


/* =========================================================
   SECTION 1: SELECT IMPORTANT HTML ELEMENTS
   ========================================================= */

// Select the mobile navigation button.
const menuButton = document.querySelector(".menu-toggle");

// Select the main navigation element.
const navigation = document.querySelector(".primary-navigation");

// Select the copyright year element.
const currentYearElement = document.querySelector("#currentyear");

// Select the last modified date element.
const lastModifiedElement = document.querySelector("#lastModified");

// Select the visitor feedback form, if it exists on the current page.
const feedbackForm = document.querySelector("#feedbackForm");

// Select the feedback message element.
const formMessage = document.querySelector("#formMessage");


/* =========================================================
   SECTION 2: LOCAL STORAGE CONFIGURATION
   ========================================================= */

// Use a descriptive key to identify stored feedback.
const STORAGE_KEY = "discoverNigeriaFeedback";


/* =========================================================
   SECTION 3: DYNAMIC FOOTER INFORMATION
   ========================================================= */

/**
 * Displays the current year in the website footer.
 */
function displayCurrentYear() {

    // Only update the element if it exists on the current page.
    if (currentYearElement) {

        // Get the current year from the user's device.
        const currentYear = new Date().getFullYear();

        // Display the current year.
        currentYearElement.textContent = currentYear;
    }
}


/**
 * Displays the last modification date of the HTML document.
 */
function displayLastModified() {

    // Only update the element if it exists on the current page.
    if (lastModifiedElement) {

        // Retrieve the browser's document modification information.
        const modificationDate = new Date(document.lastModified);

        // Check whether the retrieved date is valid.
        if (!Number.isNaN(modificationDate.getTime())) {

            // Format the modification date for easier reading.
            const formattedDate = new Intl.DateTimeFormat("en-NG", {
                dateStyle: "long",
                timeStyle: "short"
            }).format(modificationDate);

            // Display the formatted date.
            lastModifiedElement.textContent = formattedDate;

        } else {

            // Display a fallback message if the date is unavailable.
            lastModifiedElement.textContent = "Date unavailable";
        }
    }
}


/* =========================================================
   SECTION 4: MOBILE NAVIGATION FUNCTIONALITY
   ========================================================= */

/**
 * Opens or closes the mobile navigation menu.
 */
function toggleNavigation() {

    // Check that both required navigation elements exist.
    if (!menuButton || !navigation) {
        return;
    }

    // Toggle the CSS class controlling navigation visibility.
    const isOpen = navigation.classList.toggle("is-open");

    // Update the accessibility state of the navigation button.
    menuButton.setAttribute("aria-expanded", String(isOpen));

    // Update the button's accessible label.
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
}


/**
 * Closes the mobile navigation menu.
 */
function closeNavigation() {

    // Check that both required elements exist.
    if (!menuButton || !navigation) {
        return;
    }

    // Remove the class that displays the mobile navigation.
    navigation.classList.remove("is-open");

    // Update the accessibility state.
    menuButton.setAttribute("aria-expanded", "false");

    // Restore the original accessible button label.
    menuButton.setAttribute("aria-label", "Open navigation menu");
}


/**
 * Registers the mobile navigation event listeners.
 */
function initializeNavigation() {

    // Register the menu button click event.
    if (menuButton && navigation) {

        menuButton.addEventListener("click", toggleNavigation);

        // Close the navigation when a visitor selects a link.
        const navigationLinks = navigation.querySelectorAll("a");

        navigationLinks.forEach((link) => {
            link.addEventListener("click", closeNavigation);
        });

        // Close the mobile menu when the Escape key is pressed.
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeNavigation();
            }
        });
    }
}


/* =========================================================
   SECTION 5: RETRIEVE FEEDBACK FROM LOCAL STORAGE
   ========================================================= */

/**
 * Retrieves previously submitted feedback.
 *
 * Returns an array of feedback objects.
 * If the stored information is invalid or unavailable,
 * an empty array is returned.
 */
function getStoredFeedback() {

    try {

        // Retrieve the stored feedback string.
        const storedData = localStorage.getItem(STORAGE_KEY);

        // If nothing has been saved, return an empty array.
        if (!storedData) {
            return [];
        }

        // Convert the stored JSON string into JavaScript data.
        const feedbackArray = JSON.parse(storedData);

        // Confirm that the retrieved data is an array.
        if (Array.isArray(feedbackArray)) {
            return feedbackArray;
        }

        // Return an empty array if the data has an unexpected format.
        return [];

    } catch (error) {

        // Handle invalid JSON or unavailable browser storage.
        console.error("Unable to retrieve stored feedback:", error);

        return [];
    }
}


/* =========================================================
   SECTION 6: SAVE FEEDBACK TO LOCAL STORAGE
   ========================================================= */

/**
 * Saves the feedback array in browser localStorage.
 *
 * @param {Array} feedbackArray - The feedback records to save.
 * @returns {boolean} Indicates whether saving was successful.
 */
function saveFeedback(feedbackArray) {

    try {

        // Convert the JavaScript array into a JSON string.
        const feedbackJSON = JSON.stringify(feedbackArray);

        // Save the information in browser localStorage.
        localStorage.setItem(STORAGE_KEY, feedbackJSON);

        return true;

    } catch (error) {

        // Handle storage restrictions or insufficient storage space.
        console.error("Unable to save feedback:", error);

        return false;
    }
}


/* =========================================================
   SECTION 7: PROCESS VISITOR FEEDBACK
   ========================================================= */

/**
 * Collects visitor information and creates a feedback object.
 *
 * Personal email addresses are deliberately not retained in
 * localStorage. This reduces the amount of personal information
 * stored in the visitor's browser.
 *
 * @returns {Object} A feedback record.
 */
function collectFeedback() {

    // Collect visitor information from the form.
    const visitorName = document.querySelector("#visitorName").value.trim();

    const visitorEmail = document.querySelector("#visitorEmail").value.trim();

    const ratingInput = document.querySelector(
        'input[name="rating"]:checked'
    );

    const destination = document.querySelector(
        "#favouriteDestination"
    ).value;

    const visitorMessage = document.querySelector(
        "#visitorMessage"
    ).value.trim();

    const newsletterConsent = document.querySelector(
        "#newsletterConsent"
    ).checked;

    // Collect all selected visitor interests.
    const selectedInterests = Array.from(
        document.querySelectorAll('input[name="interests"]:checked')
    ).map((interest) => interest.value);

    // Create a JavaScript object containing the visitor's feedback.
    const feedbackRecord = {

        // Generate a unique identifier for the submission.
        id: Date.now(),

        // Store the visitor's name.
        name: visitorName,

        // Store the visitor's rating.
        rating: ratingInput ? ratingInput.value : "",

        // Store the visitor's selected interests.
        interests: selectedInterests,

        // Store the visitor's selected destination.
        destination: destination,

        // Store the visitor's comments.
        message: visitorMessage,

        // Store the newsletter preference.
        newsletter: newsletterConsent,

        // Record the submission date.
        submittedAt: new Date().toISOString()
    };

    // The email address is used for browser form validation
    // but is deliberately excluded from the stored record.
    void visitorEmail;

    return feedbackRecord;
}


/* =========================================================
   SECTION 8: GENERATE PERSONALISED FEEDBACK MESSAGES
   ========================================================= */

/**
 * Creates a confirmation message based on the visitor's rating.
 *
 * @param {Object} feedback - The visitor's feedback record.
 * @returns {string} A personalised confirmation message.
 */
function generateFeedbackMessage(feedback) {

    // Determine the appropriate response using conditional logic.
    if (feedback.rating === "Excellent") {

        return `Thank you, ${feedback.name}! We are delighted that you had an excellent experience exploring Discover Nigeria.`;

    } else if (feedback.rating === "Good") {

        return `Thank you, ${feedback.name}! We appreciate your positive feedback and hope you continue discovering Nigeria with us.`;

    } else if (feedback.rating === "Average") {

        return `Thank you, ${feedback.name}! Your feedback will help us improve the Discover Nigeria experience.`;

    } else {

        return `Thank you, ${feedback.name}! We value your honest feedback and will use it to identify areas for improvement.`;
    }
}


/* =========================================================
   SECTION 9: DISPLAY FEEDBACK STATISTICS
   ========================================================= */

/**
 * Calculates and displays the number of saved feedback submissions.
 *
 * @param {Array} feedbackArray - The saved feedback records.
 */
function displayFeedbackStatistics(feedbackArray) {

    // Locate the feedback message element.
    if (!formMessage) {
        return;
    }

    // Use an array method to calculate the number of submissions.
    const totalSubmissions = feedbackArray.reduce(
        (total) => total + 1,
        0
    );

    // Count positive ratings using the filter array method.
    const positiveRatings = feedbackArray.filter((feedback) => {
        return feedback.rating === "Excellent" || feedback.rating === "Good";
    });

    // Calculate the number of positive ratings.
    const positiveCount = positiveRatings.length;

    // Build the statistics message using a template literal.
    const statisticsMessage = `Total feedback submissions on this browser: ${totalSubmissions}. Positive ratings: ${positiveCount}.`;

    // Create a statistics element if one does not already exist.
    let statisticsElement = document.querySelector("#feedbackStatistics");

    if (!statisticsElement) {

        statisticsElement = document.createElement("p");

        statisticsElement.id = "feedbackStatistics";

        statisticsElement.classList.add("form-hint");

        formMessage.insertAdjacentElement("afterend", statisticsElement);
    }

    // Display the statistics.
    statisticsElement.textContent = statisticsMessage;
}


/* =========================================================
   SECTION 10: HANDLE FEEDBACK FORM SUBMISSION
   ========================================================= */

/**
 * Processes the visitor feedback form.
 *
 * This function:
 * 1. Prevents the default form submission.
 * 2. Collects visitor information.
 * 3. Retrieves previously stored feedback.
 * 4. Adds the new feedback record.
 * 5. Saves the updated array.
 * 6. Displays a personalised confirmation.
 */
function handleFeedbackSubmission(event) {

    // Prevent the browser from refreshing the page.
    event.preventDefault();

    // Check whether the form is valid.
    if (!feedbackForm.checkValidity()) {

        // Ask the browser to display its validation messages.
        feedbackForm.reportValidity();

        return;
    }

    // Collect the visitor's feedback object.
    const newFeedback = collectFeedback();

    // Retrieve all previously saved feedback records.
    const feedbackArray = getStoredFeedback();

    // Add the new record to the feedback array.
    feedbackArray.push(newFeedback);

    // Save the updated array.
    const savedSuccessfully = saveFeedback(feedbackArray);

    // Display an appropriate message depending on the save result.
    if (savedSuccessfully) {

        // Generate a personalised confirmation message.
        const confirmationMessage = generateFeedbackMessage(newFeedback);

        // Display the confirmation to the visitor.
        formMessage.textContent = confirmationMessage;

        // Update the feedback statistics.
        displayFeedbackStatistics(feedbackArray);

        // Clear the form after successful submission.
        feedbackForm.reset();

    } else {

        // Inform the visitor that the submission could not be saved.
        formMessage.textContent =
            "Your feedback could not be saved in this browser. Please try again.";
    }
}


/* =========================================================
   SECTION 11: INITIALIZE THE FEEDBACK FORM
   ========================================================= */

/**
 * Registers feedback form events and displays stored statistics.
 */
function initializeFeedbackForm() {

    // Check whether the feedback form exists on the current page.
    if (feedbackForm && formMessage) {

        // Retrieve existing feedback records.
        const feedbackArray = getStoredFeedback();

        // Display existing feedback statistics.
        displayFeedbackStatistics(feedbackArray);

        // Listen for the form submission event.
        feedbackForm.addEventListener(
            "submit",
            handleFeedbackSubmission
        );

        // Clear previous confirmation messages when the form is reset.
        feedbackForm.addEventListener("reset", () => {

            // Allow the browser to complete the reset first.
            window.setTimeout(() => {

                formMessage.textContent = "";

            }, 0);
        });
    }
}


/* =========================================================
   SECTION 12: INITIALIZE THE WEBSITE
   ========================================================= */

/**
 * Starts the website functionality after the HTML document loads.
 */
function initializeWebsite() {

    // Display the current copyright year.
    displayCurrentYear();

    // Display the document's last modified date.
    displayLastModified();

    // Activate the mobile navigation.
    initializeNavigation();

    // Activate the feedback form where available.
    initializeFeedbackForm();
}


// Run the initialization function after the HTML has been parsed.
initializeWebsite();
