import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Suad Nesimi portfolio navigation and hero', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /suad nesimi, home/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /i build complete digital systems/i })).toBeInTheDocument();
});
