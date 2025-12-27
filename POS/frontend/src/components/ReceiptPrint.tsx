import React, { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Transaction } from '../types';
import { Printer, X } from 'lucide-react';
import { format } from 'date-fns';
import './ReceiptPrint.css';

interface ReceiptPrintProps {
  transaction: Transaction;
  litres: number;
  pricePerLitre: number;
  onClose: () => void;
}

export const ReceiptPrint: React.FC<ReceiptPrintProps> = ({
  transaction,
  litres,
  pricePerLitre,
  onClose,
}) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => receiptRef.current,
    documentTitle: `Receipt-${transaction.transactionId}`,
  });

  const stationName = import.meta.env.VITE_STATION_NAME || 'Petrol Station';
  const stationAddress = import.meta.env.VITE_STATION_ADDRESS || '123 Main St, City, UK';
  const vatNumber = import.meta.env.VITE_VAT_NUMBER || 'GB123456789';

  const vatAmount = transaction.totalAmount * 0.20; // 20% VAT
  const netAmount = transaction.totalAmount - vatAmount;

  return (
    <div className="receipt-modal">
      <div className="receipt-modal-content">
        <div className="receipt-header">
          <h2>Receipt</h2>
          <div className="receipt-actions">
            <button onClick={handlePrint} className="btn-print">
              <Printer size={20} />
              Print
            </button>
            <button onClick={onClose} className="btn-close">
              <X size={20} />
            </button>
          </div>
        </div>

        <div ref={receiptRef} className="receipt-content">
          <div className="receipt-station">
            <h3>{stationName}</h3>
            <p>{stationAddress}</p>
            <p>VAT No: {vatNumber}</p>
          </div>

          <div className="receipt-divider"></div>

          <div className="receipt-details">
            <div className="receipt-row">
              <span>Transaction ID:</span>
              <span>{transaction.transactionId.substring(0, 8)}</span>
            </div>
            <div className="receipt-row">
              <span>Date & Time:</span>
              <span>{format(new Date(transaction.timestamp), 'dd/MM/yyyy HH:mm:ss')}</span>
            </div>
            <div className="receipt-row">
              <span>Pump Number:</span>
              <span>{transaction.pumpId}</span>
            </div>
            <div className="receipt-row">
              <span>Fuel Type:</span>
              <span>{transaction.fuelType}</span>
            </div>
          </div>

          <div className="receipt-divider"></div>

          <div className="receipt-items">
            <div className="receipt-item">
              <div className="item-details">
                <span>{litres.toFixed(2)} L @ £{pricePerLitre.toFixed(2)}/L</span>
              </div>
              <div className="item-amount">£{transaction.totalAmount.toFixed(2)}</div>
            </div>
          </div>

          <div className="receipt-divider"></div>

          <div className="receipt-totals">
            <div className="receipt-row">
              <span>Net Amount:</span>
              <span>£{netAmount.toFixed(2)}</span>
            </div>
            <div className="receipt-row">
              <span>VAT (20%):</span>
              <span>£{vatAmount.toFixed(2)}</span>
            </div>
            <div className="receipt-row total">
              <span>Total Amount:</span>
              <span>£{transaction.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="receipt-divider"></div>

          <div className="receipt-payment">
            <div className="receipt-row">
              <span>Payment Method:</span>
              <span>{transaction.paymentMethod.toUpperCase()}</span>
            </div>
            <div className="receipt-row">
              <span>Status:</span>
              <span className={`status-${transaction.paymentStatus}`}>
                {transaction.paymentStatus.toUpperCase()}
              </span>
            </div>
          </div>

          {transaction.offline && (
            <div className="receipt-offline-notice">
              <p>⚠️ OFFLINE TRANSACTION – SYNC PENDING</p>
            </div>
          )}

          <div className="receipt-footer">
            <p>Thank you for your business!</p>
            <p>For queries, contact: support@station.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

