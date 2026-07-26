import { Controller, Get, Post, Delete, Param, Body, Req, Sse, MessageEvent } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Observable } from 'rxjs';

@ApiTags('Chat')
@ApiBearerAuth()
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('sessions')
  @ApiOperation({ summary: 'Create a chat session' })
  async createSession(@Req() req: any, @Body('title') title: string) {
    return this.chatService.createSession(req.user?.id || 'mock-user-id', title || 'New Chat');
  }

  @Get('sessions')
  @ApiOperation({ summary: 'Get all chat sessions' })
  async getSessions(@Req() req: any) {
    return this.chatService.getSessions(req.user?.id || 'mock-user-id');
  }

  @Get('sessions/:id/messages')
  @ApiOperation({ summary: 'Get messages for a session' })
  async getMessages(@Req() req: any, @Param('id') id: string) {
    return this.chatService.getMessages(req.user?.id || 'mock-user-id', id);
  }

  @Delete('sessions/:id')
  @ApiOperation({ summary: 'Delete a chat session' })
  async deleteSession(@Req() req: any, @Param('id') id: string) {
    return this.chatService.deleteSession(req.user?.id || 'mock-user-id', id);
  }

  @Post('sessions/:id/messages')
  @Sse()
  @ApiOperation({ summary: 'Send message and receive SSE stream' })
  streamChat(@Req() req: any, @Param('id') id: string, @Body('content') content: string): Observable<MessageEvent> {
    const userId = req.user?.id || 'mock-user-id';
    return new Observable((subscriber) => {
      (async () => {
        try {
          const generator = this.chatService.streamChat(userId, id, content);
          for await (const token of generator) {
            subscriber.next({ data: { token } } as MessageEvent);
          }
          subscriber.next({ data: { done: true } } as MessageEvent);
          subscriber.complete();
        } catch (err) {
          subscriber.error(err);
        }
      })();
    });
  }
}
