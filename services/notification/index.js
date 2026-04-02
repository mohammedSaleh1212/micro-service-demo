const amqp = require('amqplib');

async function startNotificationWorker() {
    try {

        const connection = await amqp.connect('amqp://rabbitmq');
        const channel = await connection.createChannel();
        const queue = 'notifications_queue';
        console.log(`[*] Subscribing to: ${queue}`);

        await channel.assertQueue(queue, { durable: true });

        console.log('[NOTIFICATION SERVICE] Worker started. Waiting for messages...');

        channel.consume(queue, (msg) => {
            console.log("Raw message received from queue!");
            if (msg !== null) {
                const content = JSON.parse(msg.content.toString());


                const email = content.email;
                const message = content.msg || content.message;
                console.log('------------------------------------------');
                console.log('[RABBITMQ WORKER] MESSAGE CONSUMED');
                console.log(`TO: ${email}`);
                console.log(`MESSAGE: ${message}`);
                console.log('------------------------------------------');

                channel.ack(msg);
            }
        });

    } catch (error) {
        console.error("Worker Error:", error);
        setTimeout(startNotificationWorker, 5000);
    }
}

startNotificationWorker();