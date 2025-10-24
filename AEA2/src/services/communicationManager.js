import { io } from 'socket.io-client'

const socket = io('http://a23marrojgon-typeracer.daw.inspedralbes.cat:23894', { autoConnect: false })

const communicationManager = {
    connect(playerName) {
        socket.connect()
        socket.emit('setPlayerName', playerName)
    },

    onUpdatePlayerList(callback) {
        socket.on('updatePlayerList', callback)
    },

}

export default communicationManager
