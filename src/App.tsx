import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { ProductSearch } from './components/ProductSearch';
import { Recommendations } from './components/Recommendations';
import { CustomerService } from './components/CustomerService';
import { Profile } from './components/Profile';
import { Login } from './components/Login';
import { AuthProvider } from './contexts/AuthContext';
import { AppRouter } from './components/AppRouter';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <AppRouter />
      </div>
    </AuthProvider>
  );
}

export default App;