# Flashcard App

A simple and interactive Flashcard Application built with HTML, CSS, and JavaScript.

Users can create, review, and manage flashcards directly in the browser. The application stores flashcards using Local Storage, so data remains available even after refreshing the page.

## Features

* View flashcards one by one
* Flip cards to reveal answers
* Navigate between flashcards
* Add new flashcards
* Delete existing flashcards
* Save flashcards automatically using Local Storage
* Responsive design for desktop and mobile devices

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Local Storage API

## Project Structure

```text
flashcard-app/
├── index.html
├── style.css
└── script.js
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/nhypen/flashcard-app.git
```

2. Navigate to the project folder:

```bash
cd flashcard-app
```

3. Open the `index.html` file in your browser.

No additional dependencies are required.

## Usage

### Review Flashcards

* Click on a flashcard to flip it and reveal the answer.
* Use the **Previous** and **Next** buttons to navigate through flashcards.

### Add a Flashcard

1. Enter a question.
2. Enter an answer.
3. Click **Add Flashcard**.

### Delete a Flashcard

* Click the **Delete** button to remove the currently displayed flashcard.

## Local Storage

The application automatically saves all flashcards in the browser's Local Storage.

This means:

* Flashcards remain available after refreshing the page.
* No database or backend is required.

## Author
nhypen
