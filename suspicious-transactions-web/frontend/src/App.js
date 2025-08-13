import React, { useState } from 'react';
import TransactionTable from './components/TransactionTable';

function App() {
  const [transactions, setTransactions] = useState([]);

  const handleUpload = async (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('https://YOUR_BACKEND_URL/upload', {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    setTransactions(data);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Suspicious Transaction Detector</h1>
      <input type="file" onChange={handleUpload} />
      <TransactionTable transactions={transactions} />
    </div>
  );
}

export default App;
