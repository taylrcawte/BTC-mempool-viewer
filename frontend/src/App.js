import React, { useEffect, useState } from 'react';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [status, setStatus] = useState('Connecting...');

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:4000');

    socket.onopen = () => setStatus('Connected to WebSocket');
    socket.onerror = () => setStatus('WebSocket error');
    socket.onclose = () => setStatus('WebSocket closed');

    socket.onmessage = (event) => {
      try {
        const newTransaction = JSON.parse(event.data);
        setTransactions((prev) => [newTransaction, ...prev].slice(0, 50)); // Show up to 50 latest
      } catch (e) {
        console.error('Failed to parse transaction:', e, event.data);
      }
    };

    return () => {
      socket.close();
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Live Bitcoin Mempool Transactions</h1>
      <div>Status: {status}</div>
      {transactions.length === 0 ? (
        <div>No transactions received yet.</div>
      ) : (
        <table style={{ width: '100%', marginTop: 20, color: '#0f0', background: '#222' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>TxID</th>
              <th style={{ textAlign: 'left' }}>Value</th>
              <th style={{ textAlign: 'left' }}>Fee (sats)</th>
              <th style={{ textAlign: 'left' }}>vSize (bytes)</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, idx) => (
              <tr key={tx.txid || idx}>
                <td>{tx.txid || '-'}</td>
                <td>{tx.value || '-'}</td>
                <td>{tx.fee || '-'}</td>
                <td>{tx.vsize || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;