# 🧾 Invoice Builder Web App

## 📌 Overview

The **Invoice Builder** is a modern and responsive web application that allows users to create, manage, edit, and download professional invoices بسهولة. It is designed with a clean UI and real-time calculations to improve user experience.

---

## 🚀 Features

### 🧾 Invoice Creation

* Add client details (Name, Address, Invoice Number, Date)
* Add multiple items with:

  * Description
  * Quantity
  * Unit Price
  * Auto-calculated Amount

### ✏️ Editing & Deletion

* Edit item details (name, quantity, price)
* Delete items instantly
* Real-time updates in invoice preview

### 🧮 Auto Calculations

* Subtotal calculation
* Tax calculation (18%)
* Grand total update automatically

### 🎨 UI/UX Features

* Colorful modern UI using Tailwind CSS
* Responsive layout
* Clean and structured form design
* Decorative navbar and styled components


### 📄 PDF Export

* Download invoice as PDF
* Proper alignment for A4 format
* Includes all invoice details and layout

---

## 🛠️ Tech Stack

* **Frontend:** React JS
* **Styling:** Tailwind CSS
* **State Management:** React Hooks
* **PDF Generation:** html2canvas + jsPDF

---

## 📂 Project Structure

```id="rdmstr1"
src/
 ├── components/
 │   ├── InvoiceForm.jsx
 │   ├── ItemTable.jsx
 │   ├── InvoicePreview.jsx
 │   ├── DownloadButton.jsx
 ├── utils/
 │   ├── calculations.js
 ├── App.jsx
```

---

## ⚙️ Installation & Setup


### 1. Install dependencies

```bash id="rdmcmd2"
npm install
```

### 2. Run the project

```bash id="rdmcmd3"
npm run dev
```

---


## 🎯 Key Highlights

* Real-time invoice generation
* Interactive and user-friendly UI
* Professional PDF output
* Beginner-friendly yet feature-rich project

---

## 🔮 Future Improvements

* 🔔 Toast notifications instead of alerts
* 💾 Save invoices using localStorage
* 🌐 Currency conversion using API
* 🖨️ Print invoice feature
* 📊 Dashboard for invoice history

---

## 👩‍💻 Author

**Romilda J**
B.Tech Computer Science Engineering

---

## 📄 License

This project is developed for educational and learning purposes.
