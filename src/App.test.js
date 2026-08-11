import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import { initializeTimes, updateTimes } from "./Main";

const fakeTimes = ["17:00", "18:00", "19:00"];

beforeEach(() => {
  window.fetchAPI = jest.fn(() => fakeTimes);
});

function renderBookingForm(submitForm = jest.fn()) {
  render(
    <BookingForm
      availableTimes={fakeTimes}
      dispatch={jest.fn()}
      submitForm={submitForm}
    />
  );
}

test("renders the Choose date label", () => {
  renderBookingForm();

  expect(screen.getByText("Choose date")).toBeInTheDocument();
});

test("initializeTimes returns times from the API", () => {
  expect(initializeTimes()).toEqual(fakeTimes);
});

test("updateTimes gets new times for the selected date", () => {
  const action = {
    type: "dateChanged",
    date: "2026-08-05",
  };

  expect(updateTimes([], action)).toEqual(fakeTimes);
});

test("applies the HTML validation attributes", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Choose date")).toBeRequired();
  expect(screen.getByLabelText("Choose time")).toBeRequired();
  expect(screen.getByLabelText("Number of guests")).toHaveAttribute("min", "1");
  expect(screen.getByLabelText("Number of guests")).toHaveAttribute("max", "10");
  expect(screen.getByLabelText("Occasion")).toBeRequired();
});

test("disables the submit button when the form is invalid", () => {
  renderBookingForm();

  expect(
    screen.getByRole("button", { name: "Make your reservation" })
  ).toBeDisabled();
});

test("enables and submits a valid booking form", () => {
  const submitForm = jest.fn();
  renderBookingForm(submitForm);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: "2026-08-05" },
  });

  fireEvent.change(screen.getByLabelText("Choose time"), {
    target: { value: "17:00" },
  });

  fireEvent.change(screen.getByLabelText("Number of guests"), {
    target: { value: "2" },
  });

  const button = screen.getByRole("button", {
    name: "Make your reservation",
  });

  expect(button).toBeEnabled();

  fireEvent.click(button);

  expect(submitForm).toHaveBeenCalledWith({
    date: "2026-08-05",
    time: "17:00",
    guests: 2,
    occasion: "Birthday",
  });
});