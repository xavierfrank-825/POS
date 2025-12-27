import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { PumpControl } from './components/PumpControl';
import { Transactions } from './components/Transactions';
import { Shifts } from './components/Shifts';
import { Reports } from './components/Reports';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pumps" element={<PumpControl />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/shifts" element={<Shifts />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

