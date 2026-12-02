import {
    doc,
    getDoc,
    updateDoc,
    increment
} from "firebase/firestore";

import { db } from "./firebaseConfig.js";

const helpTopicRef = doc(db, "HelpTopics", "videocalls");
const guideRef = doc(db, "guides", "wSkeKV7ezkcEwA5ZL5Mg");

async function displayGuideInfo() {
    try {
        // Read the guide document
        const guideSnap = await getDoc(guideRef);

        if (guideSnap.exists()) {
            const guide = guideSnap.data();

            // Increase views by 1 in Firestore
            await updateDoc(guideRef, {
                views: increment(1)
            });

            // Display the updated view count
            document.getElementById("viewCount").textContent =
                (guide.views || 0) + 1;

        } else {
            console.log("Guide not found!");
        }

    } catch (error) {
        console.error("Error updating views:", error);
    }
}

// Run when the page opens
displayGuideInfo();



const nextButton = document.getElementById("next-btn");
const previousButton = document.getElementById("previous-btn");

const stepCounter = document.getElementById("step-counter");
const stepTitle = document.getElementById("step-title");
const stepDescription = document.getElementById("step-description");
const stepIcon = document.getElementById("step-icon");
const guideCard = document.getElementById("guide-card");
const completeScreen = document.getElementById("complete-screen");

let currentStep = 1;

// Information for each step
const steps = [
    {
        title: "Open your Phone App",
        description: "Select the phone app icon at the bottom of your home screen.",
        icon: "bi-phone"
    },
    {
        title: "Select your Contact of Choice",
        description: "Choose the person you'd like to call, or enter a phone number.",
        icon: "bi-person-circle"
    },
    {
        title: "Start a Video Call",
        description: "Select the camera icon to start your video call.",
        icon: "bi-camera-video"
    }
];

// Update the guide based on current step

function updateStep() {

    // Check if the user has gone past the final step
    if (currentStep > steps.length) {

        // Hide the guide card using Bootstrap's d-none class
        guideCard.classList.add("d-none");

        // Show the completion screen by removing d-none
        completeScreen.classList.remove("d-none");

        // Stop the function so the code below doesn't run
        return;
    }

    // Show the guide card and hide the completion screen
    guideCard.classList.remove("d-none");
    completeScreen.classList.add("d-none");

    // Get the current step from the array
    // Subtract 1 because array indexes start at 0
    const step = steps[currentStep - 1];

    // Update the step counter in the HTML
    // Backticks allow variables to be inserted using ${}
    stepCounter.textContent =
        `Step ${currentStep} of ${steps.length}`;

    // Update the step title and description using the array object
    stepTitle.textContent = step.title;
    stepDescription.textContent = step.description;

    // Change the Bootstrap icon based on the current step
    stepIcon.className = `bi ${step.icon}`;

    // Disable the Previous button if the user is on Step 1
    // === checks if two values are equal
    previousButton.disabled = currentStep === 1;

    // Change the Next button text on the final step
    if (currentStep === steps.length) {
        nextButton.textContent = "Complete Guide";
    } else {
        nextButton.textContent = "Next";
    }
}


// NEXT BUTTON

// Listen for clicks on the Next button
nextButton.addEventListener("click", function () {

    // Check that the user has not passed the final step
    if (currentStep <= steps.length) {

        // Increase the current step by 1
        // Same as currentStep = currentStep + 1
        currentStep++;

        // Run the updateStep function to display the next step
        updateStep();
    }

});


// PREVIOUS BUTTON

// Listen for clicks on the Previous button
previousButton.addEventListener("click", function () {

    // Check that the user is not already on Step 1
    if (currentStep > 1) {

        // Decrease the current step by 1
        // Same as currentStep = currentStep - 1
        currentStep--;

        // Run the updateStep function to display the previous step
        updateStep();
    }

});


// Display the first guide step when the page loads
updateStep();