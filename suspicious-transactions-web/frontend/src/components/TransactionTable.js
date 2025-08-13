import React from 'react';

const TransactionTable = ({ transactions }) => {
  if (!transactions || transactions.length === 0) return null;

  return (
    <table border="1" cellPadding="5" cellSpacing="0" style={{ marginTop: '20px', width: '100%' }}>
      <thead>
        <tr>
          {Object.keys(transactions[0]).map((col) => <th key={col}>{col}</th>)}
        </tr>
      </thead>
      <tbody>
        {transactions.map((t, i) => (
          <tr key={i} style={{ backgroundColor: t.suspicious ? '#f8d7da' : 'white' }}>
            {Object.values(t).map((val, j) => <td key={j}>{val}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionTable;
