import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import {ThemeProvider} from './context/ThemeContext';
import App from './App';
import './styles/global.css';
import './styles/refinements.css';
import './styles/agency-polish.css';
import './styles/scroll-motion.css';
import './styles/responsive.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><ThemeProvider><App/></ThemeProvider></BrowserRouter></React.StrictMode>);

import './styles/portfolio.css';

import './styles/client-experience.css';
import './styles/compact-responsive.css';
import './styles/beel-elite.css';
