import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { pumpService } from '../services/pump.service';
import { transactionService } from '../services/transaction.service';
import { syncService } from '../services/sync.service';
import { Pump, Transaction } from '../types';
import { Wifi, WifiOff, DollarSign, Droplet, Activity } from 'lucide-react';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const [pumps, setPumps] = useState<Pump[]>([]);
  const [todaySales, setTodaySales] = useState(0);
  const [todayTransactions, setTodayTransactions] = useState(0);
  const [isOnline, setIsOnline] = useState(syncService.isConnected());

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkOnline = () => setIsOnline(syncService.isConnected());
    window.addEventListener('online', checkOnline);
    window.addEventListener('offline', checkOnline);
    return () => {
      window.removeEventListener('online', checkOnline);
      window.removeEventListener('offline', checkOnline);
    };
  }, []);

  const loadData = async () => {
    const pumpData = await pumpService.getPumps();
    setPumps(pumpData);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const transactions = await transactionService.getTransactionsByDate(today, tomorrow);
    const total = transactions.reduce((sum, t) => sum + t.totalAmount, 0);
    setTodaySales(total);
    setTodayTransactions(transactions.length);
  };

  const activePumps = pumps.filter(p => p.status === 'dispensing' || p.status === 'authorized').length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Petrol Pump POS</h1>
        <div className={`connection-status ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? <Wifi size={20} /> : <WifiOff size={20} />}
          <span>{isOnline ? 'Online' : 'Offline Mode'}</span>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon sales">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <h3>Today's Sales</h3>
            <p className="stat-value">£{todaySales.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon transactions">
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <h3>Transactions</h3>
            <p className="stat-value">{todayTransactions}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pumps">
            <Droplet size={24} />
          </div>
          <div className="stat-content">
            <h3>Active Pumps</h3>
            <p className="stat-value">{activePumps} / 5</p>
          </div>
        </div>
      </div>

      <div className="pumps-overview">
        <h2>Pump Status</h2>
        <div className="pumps-grid">
          {[1, 2, 3, 4, 5].map((num) => {
            const pump = pumps.find(p => p.pumpNumber === num);
            const status = pump?.status || 'idle';
            return (
              <Link key={num} to={`/pumps?pump=${num}`} className="pump-card">
                <div className="pump-number">Pump {num}</div>
                <div className={`pump-status ${status}`}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </div>
                {pump?.fuelType && (
                  <div className="pump-fuel">{pump.fuelType}</div>
                )}
                {pump?.litresDispensed && (
                  <div className="pump-litres">{pump.litresDispensed.toFixed(2)}L</div>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="quick-actions">
        <Link to="/pumps" className="action-btn primary">Manage Pumps</Link>
        <Link to="/transactions" className="action-btn">View Transactions</Link>
        <Link to="/shifts" className="action-btn">Shifts</Link>
        <Link to="/reports" className="action-btn">Reports</Link>
      </div>
    </div>
  );
};

