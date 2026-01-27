// Remove: import React from 'react'; 
import Home from './Home/Home';
import { Toaster } from 'react-hot-toast'; // Keeping this as it was in your package.json
import './index.css'; // Ensure your global styles (background) are loaded
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <Toaster />
      <Home />
    </>
  );
}

export default App;