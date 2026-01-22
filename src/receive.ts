import amqp from 'amqplib'
const receiveFromQueue = async (routeKey: string, callback: (mdg: string) => void) => {
  try {
    const connection = await amqp.connect('amqp://localhost')
    const channel = await connection.createChannel()
    const exchange = 'order'
    await channel.assertExchange(exchange, 'direct', { durable: true })
    const q = await channel.assertQueue(routeKey, { durable: true })
    await channel.bindQueue(q.queue, exchange, routeKey)
    channel.consume(q.queue, msg => {
      if (msg) {
        callback(msg.content.toString())
      }
    }, { noAck: true })
  } catch (err) {
    console.error('Error:', err);

  }
}
 receiveFromQueue('clear-cart',msg=>{
   console.log(msg);
 })