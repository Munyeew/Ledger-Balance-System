# LedgerLite

A simple and interactive personal finance management web application that helps users calculate their monthly income, track expenses, monitor their budget, and view their financial balance.

## Overview

LedgerLite is a beginner-friendly personal finance application built with HTML, CSS, and JavaScript.

Users can enter their monthly salary and expenses, calculate their net balance, convert amounts into different currencies, and monitor whether their spending stays within their monthly budget.

## Features

- **Income & Expense Calculation** – Enter monthly salary and expenses to calculate the remaining net balance.
- **Currency Conversion** – Convert salary, expenses, and net balance between MYR, USD, and SGD using an exchange rate API.
- **Expense Visualization** – View spending distribution through an interactive doughnut chart.
- **Monthly Budget Tracking** – Set individual budgets for different spending categories.
- **Budget Status Alerts** – Receive visual feedback when spending is within or over the allocated budget.
- **Responsive Design** – Built with Bootstrap to provide a user-friendly interface across different screen sizes.

## Screenshots

### Main Dashboard
![Main Dashboard](ledgerLite.jpg)

### Monthly Budget
![Monthly Budget](ledgerLite.budget.jpg)

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Bootstrap 5
- Bootstrap Icons
- Chart.js
- Exchange Rate API

## Expense Categories

The application currently supports:

- Food
- Rent
- Transportation
- Entertainment
- Utilities
- Insurance
- Others
- Savings

## How to Run the Project

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension if you haven't already.

4. Right-click `index.html` and select **Open with Live Server**.

5. Enter your name, monthly salary, and expenses to start using the application.

## What I Learned

Through this project, I practised:

- Manipulating HTML elements using the DOM.
- Working with JavaScript functions, arrays, and objects.
- Using ES6 modules to organize JavaScript code.
- Handling asynchronous operations with `async/await`.
- Fetching exchange rates from an external API.
- Validating user inputs.
- Creating interactive charts with Chart.js.
- Implementing event listeners for user interactions.
- Building responsive layouts with Bootstrap.

## Future Improvements

- Add monthly expense history.
- Store user data using Local Storage or a database.
- Allow users to customize expense categories.
- Improve budget tracking with more detailed spending insights.

## Author

Developed as a personal learning project to practise front-end web development and JavaScript fundamentals.

