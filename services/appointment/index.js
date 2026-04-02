const express = require('express');
const db = require('./db');
const amqp = require('amqplib');
const app = express();
app.use(express.json());

let rabbitChannel; 

async function initRabbit() {
    try {
        const connection = await amqp.connect('amqp://rabbitmq');
        rabbitChannel = await connection.createChannel();
        await rabbitChannel.assertQueue('notifications_queue', { durable: true });
        console.log("✅ RabbitMQ Persistent Connection Ready");
    } catch (error) {
        console.error("RabbitMQ Init Failed:", error.message);
        setTimeout(initRabbit, 5000); 
    }
}

app.post('/book', async (req, res) => {
    const { email, slot, message } = req.body;

    if (!email || !slot) {
        return res.status(400).json({ error: "Missing email or slot_time" });
    }

    try {
        const dbResult = await db.query(
            'INSERT INTO appointments (user_email, slot_time) VALUES ($1, $2) RETURNING *',
            [email, slot]
        );

        const payload = { email, msg: message || "Your appointment is set!" };
        
        rabbitChannel.sendToQueue('notifications_queue', Buffer.from(JSON.stringify(payload)), {
            persistent: true
        });

        console.log(" [x] Sent to persistent queue");
        res.status(201).json({ success: true, data: dbResult.rows[0] });

    } catch (error) {
        console.error('Service Error:', error.message);
        res.status(500).json({ error: error.message });
    }
});

initRabbit().then(() => {
    app.listen(3001, () => console.log('🚀 Appointment Service live on 3001'));
});