import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TicketAPI branding and API documentation link', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /a clearer way to manage support work/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /explore the api/i })).toHaveAttribute(
    'href',
    'http://localhost:5000/swagger'
  );
});
