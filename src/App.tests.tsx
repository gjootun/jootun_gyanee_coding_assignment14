import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Start every test on the home page
beforeEach(() => window.history.pushState({}, '', '/'));

const goTo = (name: string) => fireEvent.click(screen.getByRole('link', { name }));

test('home page shows basic information', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Gyanee Jootun' })).toBeInTheDocument();
});

test.each(['Work', 'Skills', 'Resources', 'Developer Setup'])('navigates to %s', (name) => {
  render(<App />);
  goTo(name);
  expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument();
});

test('work page filters projects by technology', () => {
  render(<App />);
  goTo('Work');
  fireEvent.change(screen.getByTestId('dropdown'), { target: { value: 'AJAX' } });
  expect(screen.getByRole('heading', { name: 'Winnipeg Rec Finder' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'TrekReady' })).not.toBeInTheDocument();
});

test('resources page filters by category', () => {
  render(<App />);
  goTo('Resources');
  fireEvent.click(screen.getByLabelText('Tool'));
  expect(screen.getByRole('heading', { name: 'Storybook' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'PHP Manual' })).not.toBeInTheDocument();
});

test('work page links to the runnable sketches', () => {
  render(<App />);
  goTo('Work');
  expect(screen.getByRole('link', { name: 'Run Glowing Dodo' })).toHaveAttribute(
    'href',
    '/sketches/dodo.html',
  );
  expect(screen.getByRole('link', { name: 'Run Northern Lights' })).toBeInTheDocument();
});
