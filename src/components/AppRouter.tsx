import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Dashboard } from './Dashboard';
import { ProductSearch } from './ProductSearch';
import { Recommendations } from './Recommendations';
import { CustomerService } from './CustomerService';
import { Profile } from './Profile';
import { Login } from './Login';
import { AuthContext } from '../contexts/AuthContext';

export function AppRouter() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Login />;
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/search" element={<ProductSearch />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/support" element={<CustomerService />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}