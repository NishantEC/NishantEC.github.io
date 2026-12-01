import { MotionConfig } from 'motion/react';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.tsx';
import { VisitorStatsProvider } from './components/analytics/VisitorStatsProvider';
import { PanelProvider } from './components/panel/PanelProvider';
import { ThemeProvider } from './components/theme/ThemeProvider';
import { startAnalytics } from './utils/analytics';
import { printConsoleGreeting } from './utils/console-greeting';
import { startReveal } from './utils/reveal';
import './index.css';
import './design/design.css';
import './design/design';

printConsoleGreeting();
startAnalytics();
startReveal();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <PanelProvider>
        <BrowserRouter>
          <VisitorStatsProvider>
            <MotionConfig reducedMotion="user">
              <App />
            </MotionConfig>
          </VisitorStatsProvider>
        </BrowserRouter>
      </PanelProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
