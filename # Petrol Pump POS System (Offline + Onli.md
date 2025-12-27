# Petrol Pump POS System (Offline + Online)

## 1. Project Overview

This document defines the **complete functional, technical, and operational documentation** for a **Petrol Pump POS Application** designed for **UK fuel stations**, supporting **5 fuel pumps**, with **full offline + online capability**.

The system ensures uninterrupted fuel sales during internet outages and automatic synchronization once connectivity is restored.

---

## 2. Key Objectives

* Operate **100% offline** when internet is unavailable
* Seamless **online sync** when internet returns
* UK fuel station compliance
* Secure, fast, and reliable transactions
* Support **5 pumps simultaneously**

---

## 3. System Scope

### Included

* Indoor POS (cashier terminal)
* Pump integration (5 pumps)
* Offline billing & receipts
* Online payment sync
* Inventory & reporting
* User & shift management

### Excluded (Optional Add-ons)

* Loyalty programs
* Plate recognition (ANPR)
* CCTV integration

---

## 4. Architecture Overview

### High-Level Architecture

* **POS Terminal (Frontend)**

  * Web App (React / Electron)
  * Local storage (IndexedDB / SQLite)

* **Local Server (Offline Engine)**

  * Node.js / Python service
  * Local database (SQLite / MySQL)

* **Cloud Backend (Online Engine)**

  * REST APIs
  * Central database (PostgreSQL / MySQL)

* **Pump Controller Interface**

  * Vendor SDK / Protocol (Gilbarco, Tokheim, Wayne)

---

## 5. Offline Mode – Full Design

### 5.1 Offline Capabilities

When internet is DOWN:

* Fuel dispensing continues
* POS billing works
* Receipts printed
* Cash & card (local approval) accepted
* Transactions stored locally

### 5.2 Local Data Storage

Stored locally:

* Transactions
* Pump sessions
* Receipts
* Shift logs
* Inventory changes

Database:

* SQLite (recommended)
* IndexedDB (browser fallback)

---

## 6. Online Mode – Full Design

When internet is UP:

* Sync offline transactions
* Cloud reporting
* Payment confirmation
* Remote monitoring

Sync Strategy:

* Background sync
* Conflict resolution
* Retry queue

---

## 7. Pump Management (5 Pumps)

### Features

* Real-time pump status
* Start / stop pump
* Fuel volume tracking
* Price per litre
* Pump-wise reports

### Pump States

* Idle
* Authorized
* Dispensing
* Completed
* Error

---

## 8. Payment Handling

### Offline Payments

* Cash
* Deferred card transactions

### Online Payments

* Pay-at-counter
* Pay-at-pump (optional)

### UK Requirement

* Pre-authorization (e.g. £99)
* Final settlement after fuel completion

---

## 9. Receipt & Invoicing

Receipt contains:

* Station name & address
* VAT number
* Pump number
* Fuel type
* Litres dispensed
* Price per litre
* Total amount
* Date & time

Offline receipts marked:
"OFFLINE TRANSACTION – SYNC PENDING"

---

## 10. Inventory Management

* Fuel stock tracking
* Manual stock adjustment
* Daily stock reconciliation
* Offline stock updates

---

## 11. User & Shift Management

Roles:

* Admin
* Manager
* Cashier

Shift features:

* Shift start/end
* Cash in/out
* Pump reconciliation
* Offline shift logs

---

## 12. Reports & Analytics

Reports:

* Daily sales
* Pump-wise sales
* Fuel type sales
* Shift reports
* VAT reports (UK)

Offline reports:

* Stored locally
* Sync to cloud later

---

## 13. Sync Engine Design

### Sync Workflow

1. Detect internet
2. Queue unsynced records
3. Push to server
4. Receive confirmation
5. Mark synced

### Conflict Handling

* Timestamp-based priority
* Server-side validation

---

## 14. Security

* Role-based access
* Encrypted local storage
* Secure API keys
* HTTPS

Offline security:

* Encrypted SQLite DB
* Device-level authentication

---

## 15. Compliance (UK)

* VAT compliance
* MID compliance (fuel measurement)
* PCI-DSS for payments
* GDPR

---

## 16. Technology Stack (Recommended)

Frontend:

* React + Vite
* Electron (desktop POS)

Backend:

* Node.js / NestJS

Local DB:

* SQLite

Cloud DB:

* PostgreSQL

Payments:

* Stripe / Worldpay

---

## 17. Deployment

* On-prem POS terminal
* Cloud backend (AWS / Azure)
* Offline-first configuration

---

## 18. Estimated Timeline

| Phase                    | Duration |
| ------------------------ | -------- |
| Requirement finalization | 1 week   |
| UI/UX                    | 2 weeks  |
| Core POS                 | 4 weeks  |
| Pump integration         | 4 weeks  |
| Offline sync             | 3 weeks  |
| Testing                  | 2 weeks  |
| Deployment               | 1 week   |

Total: **17–18 weeks**

---

## 19. Cost Estimate (UK)

Software Development:

* MVP: £25,000 – £40,000
* Full system: £50,000 – £90,000

Hardware (per terminal):

* £1,000 – £3,000

---

## 20. Future Enhancements

* Loyalty program
* Mobile POS
* Remote pump monitoring
* AI fraud detection

---

## 21. Conclusion

This POS system ensures **zero downtime fuel sales**, regulatory compliance, and scalable architecture for UK petrol stations with **5 pumps**.

---

**End of Documentation**
