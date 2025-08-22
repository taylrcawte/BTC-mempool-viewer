const WebSocket = require('ws');
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'bitcoin-mempool-websocket',
  brokers: ['kafka:9092']
});

const consumer = kafka.consumer({ groupId: 'bitcoin-mempool-websocket-group' });

const wss = new WebSocket.Server({ port: 4000 });

let clients = [];

wss.on('connection', (ws) => {
  clients.push(ws);
  console.log('New client connected');

  ws.on('close', () => {
    clients = clients.filter(client => client !== ws);
    console.log('Client disconnected');
  });
});

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'bitcoin-mempool', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const transaction = message.value.toString();
      console.log(`Received transaction: ${transaction}`);
      clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(transaction);
        }
      });
    },
  });
};

run().catch(console.error);