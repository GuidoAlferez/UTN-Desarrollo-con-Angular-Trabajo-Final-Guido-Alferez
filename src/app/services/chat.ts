import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { Chat } from '../../interfaces/chat';
import { Message } from '../../interfaces/message';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private _chats: WritableSignal<Chat[]>  = signal(this.createMook())
  public readonly chats : Signal<Chat[]>= this._chats
  constructor (){}
  private createMook(): Chat[]{
    const now = new Date().toISOString()
    return [
      {
        id: "1",
        name:"Kevin Rodriguez",
        lastMessage:"Listorti 👍👍👍",
        messages:[
          {
            id:'1',
            text:'Hola amigo',
            fromMe: false,
            date: now
          },
          {
            id:"2",
            text:"Hola bro jugas hoy?",
            fromMe: true,
            date: now
          },
          {
            id:"3",
            text:"Nose, me acabo de desocupar y ahora me dio hambre",
            fromMe: false,
            date: now
          },
          {
            id:"4",
            text:"Voy a pedir unas Pizzas 🍕",
            fromMe: false,
            date: now
          },
          {
            id:"5",
            text:"Okee avisame cualquier cosa",
            fromMe: true,
            date: now
          },
          {
            id:"7",
            text:"Y la mandamos",
            fromMe: true,
            date: now
          },
          {
            id:"7",
            text:"Listorti 👍👍👍",
            fromMe: false,
            date: now
          },

        ]
      },
      {
        id: "2",
        name:"Danna",
        lastMessage:"Encima, ya es vierness!",
        messages:[ 
          {
            id:"1",
            text:"Jajajajajajaj",
            fromMe: false,
            date: now
          },         
          {
            id:"2",
            text:"De una",
            fromMe: false,
            date: now
          },
          {
            id:"3",
            text:"🍹🍹🍹",
            fromMe: true,
            date: now
          },
          {
            id:"4",
            text:"Encima, ya es vierness!",
            fromMe: false,
            date: now
          },
        ]
      },
      {
        id: "3",
        name:"Cristian",
        lastMessage:"Bien? 😎",
        messages:[
          {
            id:'1',
            text:'Amigoooo',
            fromMe: true,
            date: now
          },
          {
            id:'2',
            text:'Aloha, como estass?',
            fromMe: false,
            date: now
          },
          {
            id:'3',
            text:'Bien? 😎',
            fromMe: false,
            date: now
          },
        ]
      },
      {
        id: "4",
        name:"Angie",
        lastMessage:"Jajajajajajajaj",
        messages:[
{
            id:"1",
            text:"Feliz Añooooooooooooo!!!",
            fromMe: true,
            date: now
          },         
          {
            id:"2",
            text:"deaa",
            fromMe: true,
            date: now
          },
          {
            id:"3",
            text:"Que onda el perdido xd",
            fromMe: false,
            date: now
          },
          {
            id:"4",
            text:"Feliz 2027! 🎆🥳",
            fromMe: false,
            date: now
          },
          {
            id:"4",
            text:"Ahre no entendia nada",
            fromMe: false,
            date: now
          },
          {
            id:"5",
            text:"Jajajajajajajaj",
            fromMe: true,
            date: now
          },

        ]
      },
      {
        id: "5",
        name:"Jhomar",
        lastMessage:"",
        messages:[

        ]
      }
    ]
  }

  getChatsSnapshot (): Chat []{
    return this._chats()
  }

    /* Obtener chat por id */
  getChatSignal (id:string): Signal<Chat | undefined>{
    return computed(
      () => {
        return this._chats().find(chat => chat.id === id)
      })
  }

  /* Crear un chat */
  createChat (name: string): Chat{
    //Creo el chat a partir de los datos recibidos
    const new_chat : Chat = {
      id: Date.now().toString(),
      name: name,
      lastMessage: '',
      messages: []
    }
    /* Actualizo la señal */
    this._chats.update(
      (chats_actuales) => {
        return [...chats_actuales, new_chat ]
      }
    )
    return new_chat
  }

  sendMessage(chat_id:string, text: string, fromMe = true): Message | undefined {
    const new_message : Message = {
      id: Date.now().toString(),
      text: text,
      fromMe: fromMe,
      date: new Date().toISOString()
    }

    this._chats.update (
      (chats_actuales) => {
        return chats_actuales.map(
          (chat) => {
            /* Si no son el chat que quiero actualizar dejo el mensaje asi como esta */
            if(chat.id !== chat_id){
              return chat
            }
            const updated_messages = [...chat.messages, new_message]
            return {
              ...chat,
              messages: updated_messages,
              lastMessage: text
            }
          }
        )
      }
    )
    return new_message
  }
}

