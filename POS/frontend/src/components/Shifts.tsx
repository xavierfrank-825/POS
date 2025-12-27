import React, { useEffect, useState } from 'react';
import { db } from '../db/database';
import { Shift } from '../types';
import { format } from 'date-fns';
import { Play, Square, Clock } from 'lucide-react';
import './Shifts.css';

export const Shifts: React.FC = () => {
  const [currentShift, setCurrentShift] = useState<Shift | null>(null);
  const [pastShifts, setPastShifts] = useState<Shift[]>([]);
  const [cashIn, setCashIn] = useState<number>(0);
  const [cashOut, setCashOut] = useState<number>(0);

  useEffect(() => {
    loadShifts();
  }, []);

  const loadShifts = async () => {
    const allShifts = await db.shifts.toArray();
    const active = allShifts.find(s => !s.endTime);
    const past = allShifts.filter(s => s.endTime).sort((a, b) => 
      new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    );
    setCurrentShift(active || null);
    setPastShifts(past.slice(0, 10));
  };

  const startShift = async () => {
    const shift: Shift = {
      shiftId: `SHIFT-${Date.now()}`,
      userId: 'USER001',
      userName: 'Cashier',
      startTime: new Date(),
      cashIn: 0,
      cashOut: 0,
      transactions: [],
      synced: false,
    };

    await db.shifts.add(shift);
    setCurrentShift(shift);
  };

  const endShift = async () => {
    if (!currentShift) return;

    await db.shifts.update(currentShift.id!, {
      endTime: new Date(),
      cashIn,
      cashOut,
    });

    setCurrentShift(null);
    setCashIn(0);
    setCashOut(0);
    await loadShifts();
  };

  return (
    <div className="shifts">
      <h1>Shift Management</h1>

      {!currentShift ? (
        <div className="shift-start">
          <div className="start-shift-card">
            <Clock size={48} />
            <h2>No Active Shift</h2>
            <p>Start a new shift to begin processing transactions</p>
            <button onClick={startShift} className="btn-start-shift">
              <Play size={20} />
              Start Shift
            </button>
          </div>
        </div>
      ) : (
        <div className="active-shift">
          <div className="shift-card">
            <div className="shift-header">
              <div>
                <h2>Active Shift</h2>
                <p className="shift-id">{currentShift.shiftId}</p>
              </div>
              <button onClick={endShift} className="btn-end-shift">
                <Square size={20} />
                End Shift
              </button>
            </div>

            <div className="shift-details">
              <div className="detail-item">
                <span className="label">Started:</span>
                <span className="value">
                  {format(new Date(currentShift.startTime), 'dd/MM/yyyy HH:mm')}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Duration:</span>
                <span className="value">
                  {Math.floor((Date.now() - new Date(currentShift.startTime).getTime()) / 3600000)}h
                </span>
              </div>
            </div>

            <div className="cash-management">
              <h3>Cash Management</h3>
              <div className="cash-inputs">
                <div className="cash-input">
                  <label>Cash In:</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cashIn}
                    onChange={(e) => setCashIn(parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="cash-input">
                  <label>Cash Out:</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cashOut}
                    onChange={(e) => setCashOut(parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {pastShifts.length > 0 && (
        <div className="past-shifts">
          <h2>Recent Shifts</h2>
          <div className="shifts-list">
            {pastShifts.map((shift) => (
              <div key={shift.id} className="shift-item">
                <div className="shift-item-header">
                  <span className="shift-id">{shift.shiftId}</span>
                  <span className="shift-date">
                    {format(new Date(shift.startTime), 'dd/MM/yyyy')}
                  </span>
                </div>
                <div className="shift-item-details">
                  <div>
                    <span>Start:</span>
                    <span>{format(new Date(shift.startTime), 'HH:mm')}</span>
                  </div>
                  <div>
                    <span>End:</span>
                    <span>{shift.endTime ? format(new Date(shift.endTime), 'HH:mm') : 'N/A'}</span>
                  </div>
                  <div>
                    <span>Cash In:</span>
                    <span>£{shift.cashIn.toFixed(2)}</span>
                  </div>
                  <div>
                    <span>Cash Out:</span>
                    <span>£{shift.cashOut.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

