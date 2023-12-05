// index.js

// Importa as bibliotecas necessárias
const fs = require('fs');
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const { prefix } = require('./config.json');
require('dotenv').config(); // Carrega as variáveis do arquivo .env

// Cria uma nova instância do Cliente (o bot)
// Intents definem quais eventos o bot irá receber do Discord.
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Cria uma coleção para armazenar os comandos
client.commands = new Collection();

// --- CARREGADOR DE COMANDOS (COMMAND HANDLER) ---
// Lê a pasta 'src/commands' e carrega todos os arquivos .js
const commandFiles = fs.readdirSync('./src/commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const command = require(`./src/commands/${file}`);
    // Adiciona o comando à coleção, usando o nome do comando como chave
    client.commands.set(command.name, command);
    console.log(`[+] Comando carregado: ${command.name}`);
}
console.log('--- Command Handler carregado com sucesso! ---');

// --- EVENTOS DO BOT ---

// Evento 'ready': disparado quando o bot fica online com sucesso
client.once('ready', () => {
    console.log(`------------------------------------------------`);
    console.log(`✅ Bot online e operando como: ${client.user.tag}`);
    console.log(`------------------------------------------------`);
});

// Evento 'messageCreate': disparado toda vez que uma mensagem é enviada em um canal
client.on('messageCreate', message => {
    // Ignora mensagens que não começam com o prefixo ou que são de outros bots
    if (!message.content.startsWith(prefix) || message.author.bot) return;

    // Formata os argumentos e o nome do comando
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    // Se o comando não existir na coleção, ignora
    if (!client.commands.has(commandName)) return;

    // Pega o objeto do comando a partir da coleção
    const command = client.commands.get(commandName);

    try {
        // Executa o comando
        command.execute(message, args);
    } catch (error) {
        console.error(error);
        message.reply('Houve um erro ao tentar executar esse comando!');
    }
});


// Faz o login do bot no Discord usando o token do arquivo .env
client.login(process.env.TOKEN);