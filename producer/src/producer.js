const { Kafka } = require('kafkajs');
const axios = require('axios');

const kafka = new Kafka({
  clientId: 'bitcoin-mempool-producer',
  brokers: ['kafka:9092']
});

const producer = kafka.producer();

const run = async () => {
  await producer.connect();
  console.log('Producer connected');

  setInterval(async () => {
    try {
      const response = await axios.get('https://mempool.space/api/mempool/recent');
      const transactions = response.data;
      
      for (const tx of transactions) {
        await producer.send({
          topic: 'bitcoin-mempool',
          messages: [
            { value: JSON.stringify(tx) }
          ],
        });
        console.log(`Sent transaction: ${tx.txid}`);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  }, 10000); // Fetch every 10 seconds
};

run().catch(console.error);