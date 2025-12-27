import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { pumpService } from '../services/pump.service';
import { transactionService } from '../services/transaction.service';
import { Pump, Transaction } from '../types';
import { Play, Square, RotateCcw, Receipt } from 'lucide-react';
import { ReceiptPrint } from './ReceiptPrint';
import './PumpControl.css';

export const PumpControl: React.FC = () => {
  const [searchParams] = useSearchParams();
  const selectedPumpNum = parseInt(searchParams.get('pump') || '1');
  
  const [pump, setPump] = useState<Pump | null>(null);
  const [fuelType, setFuelType] = useState<string>('Unleaded');
  const [litres, setLitres] = useState<number>(0);
  const [pricePerLitre, setPricePerLitre] = useState<number>(1.50);
  const [isDispensing, setIsDispensing] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<Transaction | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [dispensingInterval, setDispensingInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadPump();
    const interval = setInterval(loadPump, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [selectedPumpNum]);

  useEffect(() => {
    return () => {
      if (dispensingInterval) {
        clearInterval(dispensingInterval);
      }
    };
  }, [dispensingInterval]);

  const loadPump = async () => {
    const pumpData = await pumpService.getPump(selectedPumpNum);
    setPump(pumpData || null);
    
    if (pumpData?.status === 'dispensing') {
      setIsDispensing(true);
      setLitres(pumpData.litresDispensed || 0);
    }
  };

  const handleAuthorize = async () => {
    if (!pump || pump.status !== 'idle') return;

    const transaction = await transactionService.createTransaction({
      pumpId: selectedPumpNum,
      fuelType,
      litres: 0,
      pricePerLitre,
      totalAmount: 0,
      paymentMethod: 'cash',
      paymentStatus: 'pending',
      receiptPrinted: false,
      offline: false
    });

    await pumpService.authorizePump(selectedPumpNum, transaction.transactionId, fuelType);
    setCurrentTransaction(transaction);
    await loadPump();
  };

  const handleStartDispensing = async () => {
    if (!pump || pump.status !== 'authorized' || !currentTransaction) return;

    setIsDispensing(true);
    await pumpService.startDispensing(selectedPumpNum, 0);
    
    // Simulate fuel dispensing
    let intervalId: NodeJS.Timeout;
    intervalId = setInterval(async () => {
      setLitres(prev => {
        const newLitres = prev + 0.1;
        pumpService.startDispensing(selectedPumpNum, newLitres);
        
        if (newLitres >= 50) { // Auto-stop at 50L for demo
          clearInterval(intervalId);
          setDispensingInterval(null);
          // Use setTimeout to avoid calling async function in setState
          setTimeout(() => {
            handleStopDispensing();
          }, 0);
        }
        return newLitres;
      });
    }, 100);
    
    setDispensingInterval(intervalId);
  };

  const handleStopDispensing = async () => {
    if (!pump || !currentTransaction) return;

    if (dispensingInterval) {
      clearInterval(dispensingInterval);
      setDispensingInterval(null);
    }

    setIsDispensing(false);
    await pumpService.completePump(selectedPumpNum);
    
    // Get current litres value - use functional update to ensure we have latest value
    const currentLitres = litres;
    const totalAmount = currentLitres * pricePerLitre;
    
    // Update existing transaction instead of creating new one
    await transactionService.updateTransaction(currentTransaction.transactionId, {
      litres: currentLitres,
      totalAmount,
      paymentStatus: 'pending',
    });

    // Update current transaction state
    setCurrentTransaction({
      ...currentTransaction,
      litres: currentLitres,
      totalAmount,
      paymentStatus: 'pending',
    });

    setShowReceipt(true);
  };

  const handleReset = async () => {
    if (dispensingInterval) {
      clearInterval(dispensingInterval);
      setDispensingInterval(null);
    }
    await pumpService.resetPump(selectedPumpNum);
    setLitres(0);
    setIsDispensing(false);
    setCurrentTransaction(null);
    setShowReceipt(false);
    await loadPump();
  };

  const handlePayment = async (method: 'cash' | 'card') => {
    if (!currentTransaction) return;

    const totalAmount = litres * pricePerLitre;
    const transaction = await transactionService.createTransaction({
      ...currentTransaction,
      litres,
      totalAmount,
      paymentMethod: method,
      paymentStatus: method === 'cash' ? 'approved' : 'pending',
    });

    await transactionService.markReceiptPrinted(transaction.transactionId);
    setShowReceipt(true);
  };

  const totalAmount = litres * pricePerLitre;

  return (
    <div className="pump-control">
      <div className="pump-control-header">
        <h1>Pump {selectedPumpNum} Control</h1>
        <div className="pump-selector">
          {[1, 2, 3, 4, 5].map(num => (
            <button
              key={num}
              className={selectedPumpNum === num ? 'active' : ''}
              onClick={() => window.location.href = `/pumps?pump=${num}`}
            >
              Pump {num}
            </button>
          ))}
        </div>
      </div>

      <div className="pump-control-content">
        <div className="pump-status-panel">
          <div className={`status-indicator ${pump?.status || 'idle'}`}>
            <h2>Status: {pump?.status?.toUpperCase() || 'IDLE'}</h2>
          </div>

          <div className="fuel-selection">
            <label>Fuel Type:</label>
            <select value={fuelType} onChange={(e) => setFuelType(e.target.value)} disabled={pump?.status !== 'idle'}>
              <option value="Unleaded">Unleaded</option>
              <option value="Diesel">Diesel</option>
              <option value="Premium">Premium</option>
            </select>
          </div>

          <div className="price-input">
            <label>Price per Litre (£):</label>
            <input
              type="number"
              step="0.01"
              value={pricePerLitre}
              onChange={(e) => setPricePerLitre(parseFloat(e.target.value))}
              disabled={pump?.status !== 'idle'}
            />
          </div>
        </div>

        <div className="dispensing-panel">
          <div className="litres-display">
            <div className="litres-value">{litres.toFixed(2)}</div>
            <div className="litres-label">Litres</div>
          </div>

          <div className="amount-display">
            <div className="amount-value">£{totalAmount.toFixed(2)}</div>
            <div className="amount-label">Total Amount</div>
          </div>

          <div className="pump-controls">
            {pump?.status === 'idle' && (
              <button className="btn-authorize" onClick={handleAuthorize}>
                <Play size={20} />
                Authorize Pump
              </button>
            )}

            {pump?.status === 'authorized' && !isDispensing && (
              <button className="btn-start" onClick={handleStartDispensing}>
                <Play size={20} />
                Start Dispensing
              </button>
            )}

            {isDispensing && (
              <button className="btn-stop" onClick={handleStopDispensing}>
                <Square size={20} />
                Stop Dispensing
              </button>
            )}

            {pump?.status === 'completed' && (
              <>
                <button className="btn-payment cash" onClick={() => handlePayment('cash')}>
                  Pay Cash
                </button>
                <button className="btn-payment card" onClick={() => handlePayment('card')}>
                  Pay Card
                </button>
                <button className="btn-reset" onClick={handleReset}>
                  <RotateCcw size={20} />
                  Reset Pump
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {showReceipt && currentTransaction && (
        <ReceiptPrint
          transaction={currentTransaction}
          litres={litres}
          pricePerLitre={pricePerLitre}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
};
