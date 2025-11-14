# Idea
This module is written in Typescript. with 1 public method namd "broadcast".
The idea is that 2 responsibility of this module can be response in difference manner with shared key which is tx_hash.

I designed this function to return tx_hash immediately
then the module will keep monitoring for transaction status without blocking, core module.

For letting the core module know the update of this module which can be done in plenty way, 
I implement the way that core module will pass callback function, which will being called after the monitoring done.

This way we can do whatsoever with the broadcast status result.

For monitoring, the service will keep polling until PENDING are gone. For other status the service will call the callback and done.

# Demo
You can try this demo script by execute
```
npm install

npx tsx demo.ts
```

This demo is the situation that we already saved the transaction to simple database.
Then we want to broadcast and save the tx_hash and the broadcast_status in whatever result.

The data are fetched by key, and the callable function are construct inside function itself, to direct update to that id.

The script will shown how the database being updated, and show that the function call done before the monitoring continue and done.

# Integration
As the way I shown in demo, this module can be edited and injescted as class object.
Requiring 1 parameter for initiate
- rpcUrl: "string" // url of the broadcast API endpoint

The usage of broadcast function required 2 parameters
```
{
    "body": {
        "symbol": "string", // Transaction symbol, e.g., BTC
        "price": bigint, // Symbol price, e.g., 100000
        "timestamp": bigint // Timestamp of price retrieval
    },
    "callbackFunc": (txHash: string, status: string) => any // Function that receive 2 arguments, txHash and status
}
```
