import { Router, RouterLink, RouterOutlet } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { ChatService } from '../services/chat';
import { Component } from '@angular/core';

@Component({
  selector: 'app-chats-component',
  imports: [CommonModule, RouterLink, RouterOutlet], 
  templateUrl: './chats-component.html',
  styleUrl: './chats-component.css',
  standalone: true
})
export class ChatsComponent { 
     constructor (public chatService: ChatService, private router: Router){

  }

  open(id: string){
    //Redireccion hacia un chat
    this.router.navigate(['/chats', id])
  }

  nuevo(){
    this.router.navigate(['/nuevo'])
  }
}



