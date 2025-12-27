import React, { useEffect, useState } from 'react';
import { transactionService } from '../services/transaction.service';
import { Transaction } from '../types';
import { format, startOfDay, endOfDay } from 'date-fns';
import { BarChart3, TrendingUp, Download } from 'lucide-react';
import './Reports.css';

export const Reports: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [dateRange, setDateRange] = useState({
    start: startOfDay(new Date()),
    end: endOfDay(new Date()),
  });

  useEffect(() => {
    loadTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateRange]);

  const loadTransactions = async () => {
    const data = await transactionService.getTransactionsByDate(dateRange.start, dateRange.end);
    setTransactions(data);
  };

  const pumpSales = [1, 2, 3, 4, 5].map(pumpId => {
    const pumpTransactions = transactions.filter(t => t.pumpId === pumpId);
    return {
      pumpId,
      sales: pumpTransactions.reduce((sum, t) => sum + t.totalAmount, 0),
      transactions: pumpTransactions.length,
    };
  });

  const fuelTypeSales = ['Unleaded', 'Diesel', 'Premium'].map(fuelType => {
    const fuelTransactions = transactions.filter(t => t.fuelType === fuelType);
    return {
      fuelType,
      sales: fuelTransactions.reduce((sum, t) => sum + t.totalAmount, 0),
      litres: fuelTransactions.reduce((sum, t) => sum + t.litres, 0),
    };
  });

  const totalSales = transactions.reduce((sum, t) => sum + t.totalAmount, 0);
  const totalLitres = transactions.reduce((sum, t) => sum + t.litres, 0);
  const avgPricePerLitre = totalLitres > 0 ? totalSales / totalLitres : 0;

  return (
    <div className="reports">
      <div className="reports-header">
        <h1>Reports & Analytics</h1>
        <div className="date-range-selector">
          <label>
            Start Date:
            <input
              type="date"
              value={format(dateRange.start, 'yyyy-MM-dd')}
              onChange={(e) => setDateRange({ ...dateRange, start: new Date(e.target.value) })}
            />
          </label>
          <label>
            End Date:
            <input
              type="date"
              value={format(dateRange.end, 'yyyy-MM-dd')}
              onChange={(e) => setDateRange({ ...dateRange, end: new Date(e.target.value) })}
            />
          </label>
        </div>
      </div>

      <div className="reports-summary">
        <div className="summary-card">
          <div className="summary-icon">
            <TrendingUp size={24} />
          </div>
          <div className="summary-content">
            <h3>Total Sales</h3>
            <p>£{totalSales.toFixed(2)}</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">
            <BarChart3 size={24} />
          </div>
          <div className="summary-content">
            <h3>Total Transactions</h3>
            <p>{transactions.length}</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">
            <TrendingUp size={24} />
          </div>
          <div className="summary-content">
            <h3>Total Litres</h3>
            <p>{totalLitres.toFixed(2)}L</p>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-icon">
            <TrendingUp size={24} />
          </div>
          <div className="summary-content">
            <h3>Avg Price/Litre</h3>
            <p>£{avgPricePerLitre.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="reports-grid">
        <div className="report-card">
          <h2>Pump-wise Sales</h2>
          <div className="pump-sales-list">
            {pumpSales.map(({ pumpId, sales, transactions: count }) => (
              <div key={pumpId} className="pump-sale-item">
                <div className="pump-sale-header">
                  <span>Pump {pumpId}</span>
                  <span>£{sales.toFixed(2)}</span>
                </div>
                <div className="pump-sale-details">
                  <span>{count} transactions</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="report-card">
          <h2>Fuel Type Sales</h2>
          <div className="fuel-sales-list">
            {fuelTypeSales.map(({ fuelType, sales, litres }) => (
              <div key={fuelType} className="fuel-sale-item">
                <div className="fuel-sale-header">
                  <span>{fuelType}</span>
                  <span>£{sales.toFixed(2)}</span>
                </div>
                <div className="fuel-sale-details">
                  <span>{litres.toFixed(2)}L</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
