# Bitcoin Mempool Kafka Project

This project is designed to fetch live Bitcoin mempool transactions, publish them to a Kafka topic, consume them, and display them in a frontend application using WebSockets.

## Project Structure

```
bitcoin-mempool-kafka
├── docker-compose.yml
├── kafka
│   └── Dockerfile
├── producer
│   ├── Dockerfile
│   ├── package.json
│   └── src
│       └── producer.js
├── consumer
│   ├── Dockerfile
│   ├── package.json
│   └── src
│       └── consumer.js
├── websocket-server
│   ├── Dockerfile
│   ├── package.json
│   └── src
│       └── server.js
├── frontend
│   ├── package.json
│   └── src
│       └── App.js
└── README.md
```

## Instructions to Startup and Run the Project

1. Ensure Docker and Docker Compose are installed on your machine.

2. Navigate to the project directory:
   ```
   cd bitcoin-mempool-kafka
   ```

3. Build and start the services using Docker Compose:
   ```
   docker-compose up --build
   ```

4. Access the frontend application in your web browser at `http://localhost:3000`.

5. The producer will start fetching Bitcoin mempool transactions and publishing them to Kafka.

6. The consumer will read from the Kafka topic and send the transactions to the WebSocket server.

7. The WebSocket server will broadcast the transactions to all connected clients, which will be displayed in the frontend application.