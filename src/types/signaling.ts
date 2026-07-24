export type ClientMessageType = 
    | "create-room"
    | "join-room"
    | "signal"
    | "leave-room";

export interface ClientMessage {
    type: ClientMessageType;
    roomCode?: string;      // only to join-room
    targetPeerId?: string;  // onlyfor signaling
    payload?: unknown;      //extra data - display name or connection info
}

export type ServerMessageType =
    | "room-created"
    | "room-joined"
    | "peer-joined"
    | "peer-left"
    | "signal"
    | "error";

export interface ServerMessage {
    type: ServerMessageType;
    roomCode?: string;
    peerId?: string;    //whose message/event this is about
    payload?: unknown;
    message?:string;    //human readble erro
}

export interface Peer {
    id: string;
    roomCode: string;
    displayName: string
}