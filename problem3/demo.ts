import { TransactionBroadcaster } from './transaction_broadcaster/transaction_broadcaster';

const broadcaster = new TransactionBroadcaster('https://mock-node-wgqbnxruha-as.a.run.app');

let simpleDatabase = {
  simple_id_abc: {
    symbol: 'ETH',
    price: 4500n,
    timestamp: 1678912345n,
    tx_hash: null,
    broadcast_status: null,
  },
};

// this demo is when we want to broadcast transcation with id = simple_id_abc
console.log("simpleDatabase", simpleDatabase);

const broadcastByTransactionId = async (id: string) => {
  const data = simpleDatabase[id];

  const saveToDatabase = (txHash: string, status: string) => {
    console.log(`tx_hash: "${txHash}" return with status: "${status}"`);
    simpleDatabase[id].broadcast_status = status;

    // now take a look at database again
    console.log("simpleDatabase", simpleDatabase);
  };

  const txHash = await broadcaster.broadcast(
    {
      symbol: data.symbol,
      price: data.price,
      timestamp: data.timestamp,
    },
    saveToDatabase
  );

  simpleDatabase[id]['tx_hash'] = txHash;

  // let take a look at current database value
  console.log("simpleDatabase", simpleDatabase);

  console.log('end of broadcastByTransactionId');
};

broadcastByTransactionId('simple_id_abc');
