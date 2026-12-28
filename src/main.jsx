import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// If anything ever throws while rendering, show a readable fallback instead of a blank page.
class Boundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error(error); document.documentElement.classList.remove('is-loading'); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'system-ui', textAlign: 'center' }}>
        <div>
          <h1 style={{ fontSize: 32, marginBottom: 12 }}>Aditya Raj · Full-Stack + AI Developer</h1>
          <p>Something went wrong while loading this page. Please refresh, or reach me at{' '}
            <a href="mailto:aadiyadav56837492@gmail.com">aadiyadav56837492@gmail.com</a>.</p>
        </div>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(<Boundary><App /></Boundary>);
