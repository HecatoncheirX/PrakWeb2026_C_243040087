import React, { useState, useEffect } from 'react';
import './App.css';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import SaldoDisplay from './components/SaldoDisplay.jsx';

function App() {
  const [transaksi, setTransaksi] = useState(() => {
    const dataTersimpan = localStorage.getItem('transaksiKeuangan');
    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  });

  useEffect(() => {
    localStorage.setItem('transaksiKeuangan', JSON.stringify(transaksi));
  }, [transaksi]);

  const handleTambah = (transaksiBaru) => {
    setTransaksi((prev) => [transaksiBaru, ...prev]);
  };

  const handleHapus = (id) => {
    setTransaksi((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1 className="app-title">💰 Catatan Keuangan Mini</h1>
        <p className="app-subtitle">Kelola keuangan Anda dengan mudah</p>
      </header>

      <main className="app-main">
        {}
        <SaldoDisplay transaksi={transaksi} />

        {}
        <TransactionForm onTambah={handleTambah} />

        {}
        <TransactionList transaksi={transaksi} onHapus={handleHapus} />
      </main>

      <footer className="app-footer">
        <p>Data tersimpan di localStorage &bull; Catatan Keuangan Mini &copy; 2026</p>
      </footer>
    </div>
  );
}

export default App;
