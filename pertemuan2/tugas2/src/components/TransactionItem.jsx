import React from 'react';

function TransactionItem({ transaksi, onHapus }) {
  const isPemasukan = transaksi.jenis === 'Pemasukan';

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(Number(angka));
  };

  return (
    <div className={`transaction-item ${isPemasukan ? 'pemasukan' : 'pengeluaran'}`}>
      <div className="transaction-info">
        {}
        <span className={`badge ${isPemasukan ? 'badge-pemasukan' : 'badge-pengeluaran'}`}>
          {isPemasukan ? '▲ Pemasukan' : '▼ Pengeluaran'}
        </span>
        <p className="transaction-keterangan">{transaksi.keterangan}</p>
        <p className="transaction-tanggal">{transaksi.tanggal}</p>
      </div>

      <div className="transaction-right">
        {}
        <p className={`transaction-nominal ${isPemasukan ? 'nominal-pemasukan' : 'nominal-pengeluaran'}`}>
          {isPemasukan ? '+' : '-'} {formatRupiah(transaksi.nominal)}
        </p>
        {}
        <button
          className="btn-hapus"
          onClick={() => onHapus(transaksi.id)}
          title="Hapus transaksi"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;
