import React, { useEffect, useState } from 'react';
import { transactionService } from '../services/transaction.service';
import { Transaction } from '../types';
import { format } from 'date-fns';
import { Receipt, Search, Download } from 'lucide-react';
import './Transactions.css';

export const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState({
    start: new Date(new Date().setHours(0, 0, 0, 0)),
    end: new Date(),
  });

  useEffect(() => {
    loadTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateFilter]);

  useEffect(() => {
    filterTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, transactions]);

  const loadTransactions = async () => {
    const data = await transactionService.getTransactionsByDate(dateFilter.start, dateFilter.end);
    setTransactions(data);
  };

  const filterTransactions = () => {
    let filtered = transactions;

    if (searchTerm) {
      filtered = filtered.filter(
        t =>
          t.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.fuelType.toLowerCase().includes(searchTerm.toLowerCase()) ||
          t.pumpId.toString().includes(searchTerm)
      );
    }

    setFilteredTransactions(filtered);
  };

  const exportToCSV = () => {
    const headers = ['Transaction ID', 'Date', 'Pump', 'Fuel Type', 'Litres', 'Price/L', 'Total', 'Payment', 'Status'];
    const rows = filteredTransactions.map(t => [
      t.transactionId,
      format(new Date(t.timestamp), 'dd/MM/yyyy HH:mm'),
      t.pumpId,
      t.fuelType,
      t.litres.toFixed(2),
      t.pricePerLitre.toFixed(2),
      t.totalAmount.toFixed(2),
      t.paymentMethod,
      t.paymentStatus,
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
  };

  const totalSales = filteredTransactions.reduce((sum, t) => sum + t.totalAmount, 0);

  return (
    <div className="transactions">
      <div className="transactions-header">
        <h1>Transactions</h1>
        <div className="transactions-actions">
          <button onClick={exportToCSV} className="btn-export">
            <Download size={20} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="transactions-filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by ID, fuel type, or pump..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="date-filters">
          <label>
            Start Date:
            <input
              type="date"
              value={format(dateFilter.start, 'yyyy-MM-dd')}
              onChange={(e) => setDateFilter({ ...dateFilter, start: new Date(e.target.value) })}
            />
          </label>
          <label>
            End Date:
            <input
              type="date"
              value={format(dateFilter.end, 'yyyy-MM-dd')}
              onChange={(e) => setDateFilter({ ...dateFilter, end: new Date(e.target.value) })}
            />
          </label>
        </div>
      </div>

      <div className="transactions-summary">
        <div className="summary-card">
          <h3>Total Transactions</h3>
          <p>{filteredTransactions.length}</p>
        </div>
        <div className="summary-card">
          <h3>Total Sales</h3>
          <p>£{totalSales.toFixed(2)}</p>
        </div>
      </div>

      <div className="transactions-table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date & Time</th>
              <th>Pump</th>
              <th>Fuel Type</th>
              <th>Litres</th>
              <th>Price/L</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Synced</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={10} className="no-data">No transactions found</td>
              </tr>
            ) : (
              filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="transaction-id">
                    {transaction.transactionId.substring(0, 8)}...
                  </td>
                  <td>{format(new Date(transaction.timestamp), 'dd/MM/yyyy HH:mm')}</td>
                  <td>Pump {transaction.pumpId}</td>
                  <td>{transaction.fuelType}</td>
                  <td>{transaction.litres.toFixed(2)}L</td>
                  <td>£{transaction.pricePerLitre.toFixed(2)}</td>
                  <td className="amount">£{transaction.totalAmount.toFixed(2)}</td>
                  <td>
                    <span className={`badge payment-${transaction.paymentMethod}`}>
                      {transaction.paymentMethod}
                    </span>
                  </td>
                  <td>
                    <span className={`badge status-${transaction.paymentStatus}`}>
                      {transaction.paymentStatus}
                    </span>
                  </td>
                  <td>
                    {transaction.synced ? (
                      <span className="badge synced">✓</span>
                    ) : (
                      <span className="badge not-synced">⚠</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
