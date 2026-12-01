import { Injectable, signal, computed } from '@angular/core';
import { ChatConversation, ChatMessage, ChatAttachment } from '../models/chat.model';
import { MOCK_CHAT_CONVERSATIONS, CANNED_RESPONSES } from '../mock-data/chat.data';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private readonly conversationsState = signal<ChatConversation[]>(MOCK_CHAT_CONVERSATIONS);
  readonly activeConversationId = signal<string>(MOCK_CHAT_CONVERSATIONS[0]?.id || '');
  readonly searchQuery = signal<string>('');
  readonly activeFilter = signal<string>('all');
  readonly isGuestTyping = signal<boolean>(false);

  readonly cannedReplies = CANNED_RESPONSES;

  readonly activeConversation = computed<ChatConversation | null>(() => {
    const id = this.activeConversationId();
    return this.conversationsState().find(c => c.id === id) || null;
  });

  readonly filteredConversations = computed<ChatConversation[]>(() => {
    const list = this.conversationsState();
    const query = this.searchQuery().toLowerCase().trim();
    const filter = this.activeFilter();

    return list.filter(conv => {
      const matchSearch =
        !query ||
        conv.guest.name.toLowerCase().includes(query) ||
        conv.guest.email.toLowerCase().includes(query) ||
        conv.lastMessage.toLowerCase().includes(query) ||
        (conv.guest.currentBooking?.code || '').toLowerCase().includes(query);

      if (!matchSearch) return false;

      if (filter === 'unread') return conv.unreadCount > 0;
      if (filter === 'vip') return conv.guest.vipTier.includes('VIP');
      if (filter === 'online') return conv.guest.isOnline;
      return true;
    });
  });

  readonly totalUnreadCount = computed<number>(() => {
    return this.conversationsState().reduce((sum, c) => sum + (c.unreadCount || 0), 0);
  });

  selectConversation(id: string): void {
    this.activeConversationId.set(id);
    this.markAsRead(id);
  }

  markAsRead(id: string): void {
    this.conversationsState.update(list =>
      list.map(c => {
        if (c.id === id && c.unreadCount > 0) {
          return {
            ...c,
            unreadCount: 0,
            messages: c.messages.map(m => ({ ...m, status: 'read' as const }))
          };
        }
        return c;
      })
    );
  }

  sendMessage(text: string, attachment?: ChatAttachment): void {
    const active = this.activeConversation();
    if (!active || !text.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      conversationId: active.id,
      sender: 'admin',
      senderName: 'Alexander Wright (Concierge)',
      text: text.trim(),
      timestamp: timeStr,
      status: 'sent',
      attachment
    };

    this.conversationsState.update(list =>
      list.map(c => {
        if (c.id === active.id) {
          return {
            ...c,
            lastMessage: text.trim(),
            lastMessageTime: timeStr,
            messages: [...c.messages, newMsg]
          };
        }
        return c;
      })
    );

    this.scheduleGuestReply(active.id, active.guest.name);
  }

  private scheduleGuestReply(conversationId: string, guestName: string): void {
    setTimeout(() => {
      if (this.activeConversationId() === conversationId) {
        this.isGuestTyping.set(true);
      }

      setTimeout(() => {
        this.isGuestTyping.set(false);
        const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const replies = [
          `Thank you so much Alexander! That sounds wonderful. We truly appreciate the swift coordination.`,
          `Understood and agreed. Please proceed with finalizing those arrangements.`,
          `Excellent news! Looking forward to the extraordinary experience.`,
          `Perfect. I have received the updated details. See you soon!`
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];

        const guestMsg: ChatMessage = {
          id: `msg-${Date.now()}`,
          conversationId,
          sender: 'guest',
          senderName: guestName,
          text: randomReply,
          timestamp: replyTime,
          status: 'read'
        };

        this.conversationsState.update(list =>
          list.map(c => {
            if (c.id === conversationId) {
              const isCurrent = this.activeConversationId() === conversationId;
              return {
                ...c,
                lastMessage: randomReply,
                lastMessageTime: replyTime,
                unreadCount: isCurrent ? 0 : c.unreadCount + 1,
                messages: [...c.messages, guestMsg]
              };
            }
            return c;
          })
        );
      }, 1500);
    }, 1200);
  }
}
