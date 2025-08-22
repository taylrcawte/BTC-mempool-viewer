FROM wurstmeister/kafka:latest

ENV KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://kafka:9092
ENV KAFKA_LISTENER_SECURITY_PROTOCOL_MAP=PLAINTEXT:PLAINTEXT
ENV KAFKA_LISTENERS=PLAINTEXT://0.0.0.0:9092
ENV KAFKA_ZOOKEEPER_CONNECT=zookeeper:2181

# COPY ./kafka/start-kafka.sh /usr/local/bin/start-kafka.sh
# RUN chmod +x /usr/local/bin/start-kafka.sh

# CMD ["/usr/local/bin/start-kafka.sh"]