import { render } from '@testing-library/react';
import React from 'react';
// 💡 CRITICAL FIX: Importing the 'Home' component, which exists at 'src/pages/Home.js'.
// You must ensure this file is available in your repository.
import Home from './pages/Home'; 
// Use the mocked or actual BrowserRouter
import { BrowserRouter } from 'react-router-dom'; 

// This test ensures the component can render without throwing dependency errors
test('Home component renders successfully within router context', () => {
  // CRITICAL: The component must be wrapped in the BrowserRouter 
  // because the router context is required by many dependencies (Link, useNavigate, etc.).
  const { unmount } = render(
    <BrowserRouter>
      {/* Rendering the Home component */}
      <Home /> 
    </BrowserRouter>
  );
  
  // This is the simplest possible passing test: asserting that the rendering didn't crash.
  // We expect the render operation to complete without throwing an error.
  expect(true).toBe(true); 
  
  // Clean up the rendered component
  unmount(); 
});
