import React, { Suspense } from 'react';
import UserGallery from './components/UserGallery';
import ErrorBoundary from './components/ErrorBoundary';
import { getUsersPromise } from './actions/users';

// Initialize promise outside to prevent re-renders from re-fetching
const usersPromise = getUsersPromise();

function App() {
  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#333' }}>Day 5 Assignment: User Card Gallery</h1>
        <p>Built with React 19 <code>use()</code>, hook & Suspense</p>
      </header>

      <ErrorBoundary>
        <Suspense fallback={
          <div style={{ textAlign: 'center', fontSize: '1.5rem', marginTop: '50px' }}>
            ⏳ Loading User Cards...
          </div>
        }>
          <UserGallery usersPromise={usersPromise} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default App;