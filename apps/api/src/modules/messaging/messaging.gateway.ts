import { SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class MessagingGateway {
    @WebSocketServer()
    server!: Server;

    @SubscribeMessage('message.send')
    handleMessage(client: any, payload: { chatId: string; text: string }) {
        const event = 'message.new';
        this.server.to(payload.chatId).emit(event, {
            chatId: payload.chatId,
            text: payload.text,
            senderId: client.id,
            createdAt: new Date().toISOString(),
        });
        return { status: 'sent' };
    }
}
