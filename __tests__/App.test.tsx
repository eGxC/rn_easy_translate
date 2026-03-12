/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', () => {
  const renderer = ReactTestRenderer.create(<App />);
  expect(renderer).toBeTruthy();
});
