import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('summary stays in sync when a task is toggled', () => {
  render(<App />);

  expect(screen.getByText('2', { selector: 'strong' })).toBeInTheDocument();
  expect(screen.getByText('1', { selector: 'strong' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('checkbox', { name: 'Mark Inspect the component tree complete' }));

  expect(screen.getByText('1', { selector: 'strong' })).toBeInTheDocument();
  expect(screen.getByText('2', { selector: 'strong' })).toBeInTheDocument();
  const completedTask = screen.getByText('Inspect the component tree').closest('li');
  expect(within(completedTask).getByText('Done')).toBeInTheDocument();
});

test('adding a task trims its title and updates the list and summary', () => {
  render(<App />);
  const input = screen.getByRole('textbox', { name: 'New task' });

  fireEvent.change(input, { target: { value: '  Check the props  ' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add task' }));

  expect(screen.getByText('Check the props')).toBeInTheDocument();
  expect(input).toHaveValue('');
  expect(screen.getByText('3', { selector: 'strong' })).toBeInTheDocument();
});

test('clearing completed tasks removes only completed items', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Clear completed' }));

  const taskList = screen.getByRole('list', { name: 'Tasks' });
  expect(within(taskList).queryByText('Trace state and props')).not.toBeInTheDocument();
  expect(within(taskList).getAllByRole('checkbox')).toHaveLength(2);
  expect(screen.getByText('2', { selector: 'strong' })).toBeInTheDocument();
});

test('does not add a task containing only whitespace', () => {
  render(<App />);
  const input = screen.getByRole('textbox', { name: 'New task' });

  fireEvent.change(input, { target: { value: '   ' } });

  expect(screen.getByRole('button', { name: 'Add task' })).toBeDisabled();
});
