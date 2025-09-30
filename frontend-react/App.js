import React, { useEffect, useState } from 'react';
function App() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <h1>Order List</h1>
      <ul>{orders.map(order => <li key={order}>{order}</li>)}</ul>
    </div>
  );
}
export default App;
