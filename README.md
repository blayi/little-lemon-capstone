# Little Lemon Reserve a Table

A React web app for the Little Lemon restaurant. Visitors can choose a date, available time, number of guests, and an occasion to make a table reservation.

## Features

- Responsive Little Lemon homepage
- Navigation with React Router
- Controlled booking form
- Client-side validation for date, time, guests, and occasion
- Available booking times loaded from the Little Lemon API
- Booking confirmation page
- Unit tests for booking times, validation, and form submission
- Semantic HTML and accessible form labels

## Run the project

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Run the tests

```bash
npm test -- --watchAll=false
```

## Booking flow

1. Select **Reserve a Table**.
2. Choose a date, time, guest number, and occasion.
3. The reservation button becomes available only when the form is valid.
4. Submit the form to see the booking confirmation page.
