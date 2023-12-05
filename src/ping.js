// src/commands/ping.js

// Todo arquivo de comando segue esta estrutura básica
module.exports = {
    name: 'ping', // O nome do comando
    description: 'Verifica a latência do bot.', // A descrição do comando
    execute(message, args) {
        // A lógica do comando vai aqui
        const latency = Date.now() - message.createdTimestamp;
        message.channel.send(`🏓 Pong! A latência da API é de ${latency}ms.`);
    },
};