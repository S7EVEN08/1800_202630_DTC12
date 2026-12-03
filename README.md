# Older and Wiser

## Overview

Older and Wiser is a web application designed to help older adults
become more familiar and comfortable with modern technology.
The application provides simple, step-by-step instructions for
everyday tasks, such as connecting to Wi-Fi, making video calls,
and connecting devices through Bluetooth.

Additionally, the Ask for Help feature allows users to submit
help requests if they cannot find answers to their questions
in the available guides. The Leave a Solution feature also
allows users to share their solutions to help others who
experience similar problems.

This application was developed for the COMP 1800 course at BCIT.
The main goal of this project is to help older adults become
more confident and independent when using technology by
providing a simple and user-friendly application.

---

## Theme Connection

Older and Wiser connects to the theme in several ways:

- **Learning and Memory, Accessibility and Independence:**
  The application provides simple, step-by-step instructions
  to help older adults learn and remember how to use technology.
  Additionally, the use of clear headings, simple language,
  and a simple layout allows older adults to navigate the
  application independently.

- **Digital Confidence:** 
  The Ask for Help feature allows
  users to ask for assistance if they experience difficulties
  or cannot find answers to their questions in the available
  guides. This helps them become more comfortable and
  confident when using technology.

- **Connection:** The application provides instructions on
  how to make video calls, which helps older adults stay
  connected with their friends and family.

---

## Features

- Browse different technology topics.
- Search for guides using the search bar.
- View step-by-step instructions with icons.
- Navigate through instructions using Next and Previous buttons.
- Submit help requests through the Ask for Help feature.
- Upload a photo to provide more information about a problem.
- Select a preferred contact method.
- Review the information before submitting a help request.
- Share solutions through the Leave a Solution feature.
- View solutions submitted by other users.

---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **CSS Framework:** Bootstrap
- **Build Tool:** Vite
- **Database:** Firebase Firestore
- **Hosting:** Firebase Hosting
- **Version Control:** Git and GitHub
- **Project Management:** Trello

---

## Setup Instructions

Make sure Git, Node.js, and npm are installed before
running the application.

1. Clone the repository from GitHub using
   `git clone https://github.com/S7EVEN08/1800_202630_DTC12.git`.
2. Open the project folder in Visual Studio Code.
3. Open the terminal and run `npm install` to install
   the required packages.

### Firebase Setup

Before running the application, set up Firebase by
following these steps:

1. Create a `.env` file in the main project folder.
2. Copy the required configuration values from the
   Firebase project settings.
3. Add the following environment variables to the `.env` file:

   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_APP_ID`

4. Make sure the `.env` file is included in `.gitignore`
   to avoid sharing the file on GitHub.

### Running the Application

1. Open the terminal and run `npm run dev` to start
   the development server.
2. Open the URL shown in the terminal to view the application.

To build the application, run `npm run build`.

To preview the built application, run `npm run preview`.

---

## Folder Structure

```
Older-and-Wiser/
├── src/
│   ├── components/
│   ├── app.js
│   ├── ask-for-help.js
│   ├── authentication.js
│   ├── bluetooth.js
│   ├── calls.js
│   ├── contact-method.js
│   ├── eachcard.js
│   ├── firebaseConfig.js
│   ├── guide.js
│   ├── help-topics.js
│   ├── index.js
│   ├── loginSignup.js
│   ├── main.js
│   ├── navbar.js
│   ├── request-confirmation.js
│   └── review-request.js
├── styles/
│   └── style.css
├── ask-for-help.html
├── bluetooth.html
├── calls.html
├── construction.html
├── contact-method.html
├── eachcard.html
├── guide.html
├── help-topics.html
├── index.html
├── login.html
├── request-confirmation.html
├── review-request.html
├── firebase.json
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Contributors

### Karen Law

- Developed the Ask for Help and Leave a Solution features.
- Implemented the photo upload and image preview functions.
- Developed the Preferred Contact Method, Review Request,
  and Request Confirmation pages.
- Used Firebase to store, retrieve, and update help requests
  and solutions.
- Worked on the design and layout of the application.
- Participated in usability testing and project documentation.

### Nicholas Lewis

- Developed the Help Topics feature.
- Implemented step-by-step instructions for three different
  guide cards with icons and Next and Previous buttons.
- Developed a search bar to help users find guides more easily.
- Added an Under Construction page for the unfinished
  Guides section.

---

## Citations and References

- [Bootstrap](https://getbootstrap.com/) - Used for styling
  and designing the layout of the application.

- [Bootstrap Icons](https://icons.getbootstrap.com/) - Used
  for icons throughout the application.

- [Firebase](https://firebase.google.com/docs) - Used for
  storing, retrieving, and updating information.

- [Vite](https://vite.dev/) - Used for running and building
  the application.

- [ChatGPT](https://chatgpt.com/) - Used for coding guidance,
  code explanations, and assistance with fixing errors.

---

## Limitations

- The Guides section on the homepage is not completed
  due to time constraints and the loss of a group member.
- The application only provides a limited number of help
  topics and step-by-step instructions.
- The Users collection in Firebase is not fully implemented,
  which was intended to store users' personal information
  and preferences.
- The overall design of the application can be further
  improved, especially the colour scheme, layout, and
  navigation.

---

## Future Work

- Complete the Guides section on the homepage.
- Add more help topics based on the common problems
  older adults face when using technology.
- Improve the overall design by making the layout more
  consistent, the instructions clearer, and the navigation
  easier for older adults to follow.
- Add more colours to differentiate and highlight
  important information on the homepage.
- Complete the Users collection in Firebase to store
  users' personal information and preferences.

---
