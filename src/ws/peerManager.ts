import { WebSocket } from "ws";
import { customAlphabet } from "nanoid";
import { Peer } from "../types/signaling"

const generateRoomCode = customAlphabet("23456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", 5);

interface Connection {
    peer: Peer;
    socket: WebSocket;
}

class PeerManger {

    private rooms: Map<string, Map<string,Connection>> = new Map();
    private peerRoomIndex: Map<string, string> = new Map();

    createRoom(peerId: string, socket: WebSocket, displayName: string): Peer {
        const roomCode = generateRoomCode();
        const peer: Peer = { id: peerId, roomCode, displayName};

        this.rooms.set(roomCode, new Map([[peerId, {peer, socket}]]));
        this.peerRoomIndex.set(peerId, roomCode);

        return peer;
    }

    joinRoom(
        peerId: string,
        roomCode: string,
        socket: WebSocket,
        displayName: string
    ): { peer: Peer; existingPeers: Peer[] } | null {
        const room = this.rooms.get(roomCode);
        if(!room) return null;

        const peer: Peer = {id: peerId, roomCode, displayName};
        const existingPeers = Array.from(room.values()).map((c) => c.peer);

        room.set(peerId, {peer, socket});
        this.peerRoomIndex.set(peerId, roomCode);

        return { peer, existingPeers };
    }

    getRoomPeers(roomCode: string, excludedPeerId?: string): Connection[] {
        const room = this.rooms.get(roomCode);
        if(!room) return [];
        return Array.from(room.values()).filter((c) => c.peer.id !== excludedPeerId);
    }

    getConnection(roomCode: string, peerId: string): Connection | undefined {
        return this.rooms.get(roomCode)?.get(peerId);
    }
}

export const peerManager = new PeerManger();