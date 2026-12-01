import {
  Component,
  OnInit,
  signal,
  inject,
  ViewChild,
  ElementRef,
  AfterViewChecked
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { ChatService } from '../../../services/chat.service';
import { ChatConversation } from '../../../models/chat.model';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    InputTextModule,
    TagModule,
    TooltipModule
  ],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnInit, AfterViewChecked {
  readonly chatService = inject(ChatService);

  @ViewChild('scrollContainer') private scrollContainer?: ElementRef<HTMLDivElement>;

  messageText = signal<string>('');
  showDossier = signal<boolean>(true);
  showCannedReplies = signal<boolean>(false);
  private shouldScrollBottom = false;

  filterTabs = [
    { id: 'all', label: 'All Inquiries' },
    { id: 'unread', label: 'Unread' },
    { id: 'vip', label: 'VIP Guests' },
    { id: 'online', label: 'Active Now' }
  ];

  ngOnInit(): void {
    this.shouldScrollBottom = true;
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollBottom) {
      this.scrollToBottom();
      this.shouldScrollBottom = false;
    }
  }

  selectConversation(conv: ChatConversation): void {
    this.chatService.selectConversation(conv.id);
    this.shouldScrollBottom = true;
  }

  onFilterChange(filterId: string): void {
    this.chatService.activeFilter.set(filterId);
  }

  onSearchChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.chatService.searchQuery.set(val);
  }

  sendMessage(): void {
    const text = this.messageText().trim();
    if (!text) return;

    this.chatService.sendMessage(text);
    this.messageText.set('');
    this.showCannedReplies.set(false);
    this.shouldScrollBottom = true;
  }

  sendCannedReply(reply: string): void {
    this.chatService.sendMessage(reply);
    this.showCannedReplies.set(false);
    this.shouldScrollBottom = true;
  }

  sendPackageQuotation(): void {
    const active = this.chatService.activeConversation();
    if (!active) return;

    this.chatService.sendMessage(
      'Here is the confirmed bespoke proposal and helicopter transfer dossier for your itinerary.',
      {
        type: 'package',
        title: 'Naples Airport to Positano Villa Helicopter Charter',
        subtitle: 'Eurocopter EC130 VIP • 25 Min Direct Transfer',
        price: 3400
      }
    );
    this.shouldScrollBottom = true;
  }

  toggleDossier(): void {
    this.showDossier.update(v => !v);
  }

  private scrollToBottom(): void {
    if (this.scrollContainer) {
      try {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      } catch {}
    }
  }
}
