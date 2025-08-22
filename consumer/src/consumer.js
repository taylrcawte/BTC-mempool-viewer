const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'bitcoin-mempool-consumer',
  brokers: ['kafka:9092']
});

const consumer = kafka.consumer({ groupId: 'bitcoin-mempool-group' });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'bitcoin-mempool', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const transaction = message.value.toString();
      console.log(`Received transaction: ${transaction}`);
      // Here you can add code to send the transaction to the WebSocket server
    },
  });
};

run().catch(console.error);