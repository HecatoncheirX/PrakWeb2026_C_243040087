import React from 'react';
import TransactionItem from './TransactionItem.jsx';

function TransactionList({ transaksi, onHapus }) {
  return (
    <div className="list-container">
      <h2 className="list-title">Riwayat Transaksi</h2>

      {}
      {transaksi.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">📭</p>
          <p className="empty-text">Belum ada transaksi.</p>
          <p className="empty-subtext">Silakan tambahkan transaksi pertama Anda!</p>
        </div>
      ) : (
        <div className="transaction-list">
          {transaksi.map((item) => (
            <TransactionItem
              key={item.id}
              transaksi={item}
              onHapus={onHapus}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;
