import React from 'react';
import { Link } from 'react-router-dom';
import Text from '../components/Text';

function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <Text text="That page does not exist." />
      <Link to="/">Back to the home page</Link>
    </>
  );
}

export default NotFound;
