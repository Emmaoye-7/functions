import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => {
  jest.useRealTimers();
});

test('shows and hides the person profile when toggled', () => {
  render(<App />);

  expect(screen.queryByRole('article')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /show profile/i }));
  expect(screen.getByRole('heading', { name: 'Amina Diallo' })).toBeInTheDocument();
  expect(screen.getByText(/product designer/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /hide profile/i }));
  expect(screen.queryByRole('article')).not.toBeInTheDocument();
});

test('counts elapsed seconds from when the component mounts', () => {
  jest.useFakeTimers();
  render(<App />);

  expect(screen.getByText(/time since mount:/i)).toHaveTextContent(
    'Time since mount: 0 seconds'
  );

  act(() => {
    jest.advanceTimersByTime(3000);
  });

  expect(screen.getByText(/time since mount:/i)).toHaveTextContent(
    'Time since mount: 3 seconds'
  );
});
