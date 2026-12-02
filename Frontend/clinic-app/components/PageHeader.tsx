import React from 'react';
import Nav from './Nav';

const PageHeader = async () => {
  return (
    <header className="container h-full mx-auto flex justify-end items-center p-4">
      <Nav />
    </header>
  );
};

export default PageHeader;