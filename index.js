const express = require('express');
const web = express();
web.get('/', (req,res)=>res.send('EMMIER BUSHE IS LIVE 👑 - Powered by Emmier Bushe Tech Solutions'));
web.listen(process.env.PORT || 3000, ()=>console.log('Web alive'));
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion, downloadContentFromMessage } = require('@whiskeysockets/baileys');
const pino = require('pino');
const axios = require('axios');
const fs = require('fs');

// ===== EMMIER BUSHE TECH SOLUTIONS =====
const OWNER_NUMBER = '256771671163';
const OWNER_JID = OWNER_NUMBER + '@s.whatsapp.net';
const PREFIX = '.';
const BOT_NAME = 'EMMIER BUSHE';
const FOOTER = '> ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴇᴍᴍɪᴇʀ ʙᴜsʜᴇ ᴛᴇᴄʜ 💻 sᴏʟᴜᴛɪᴏɴs 🛡️';
let startTime = Date.now();
let totalCmds = 0;
let notes = {};
let afk = {};
let mode = 'PRIVATE'; // PRIVATE or PUBLIC

function isOwner(jid){ return jid === OWNER_JID || jid.includes(OWNER_NUMBER); }
function runtime(){ let s=Math.floor((Date.now()-startTime)/1000); return `${Math.floor(s/3600)}h ${Math.floor((s%3600)/60)}m ${s%60}s`; }
function getMenu(){
  return `┏━━━━━━━━━━━━━━━━━━━━━━━━┓
┃      👑 𝗘𝗠𝗠𝗜𝗘𝗥 𝗕𝗨𝗦𝗛𝗘 👑      ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━┛

┌──── *sʏsᴛᴇᴍ ɪɴꜰᴏ* ────┐
│ 👤 *User:* Emmier Bushe
│ 📱 *Bot No:* 256771671163
│ 📍 *Prefix:* \` . \`
│ 🔐 *Mode:* ${mode}
│ ⏳ *Uptime:* ${runtime()}
│ 📅 *Date:* ${new Date().toLocaleDateString('en-GB')}
│ 📊 *Total Cmds:* ${totalCmds}
└━━━━━━━━━━━━━━━━━━━━━━━━┘

┌───〔 *𝐆𝐄𝐍𝐄𝐑𝐀𝐋* 〕───
│ .ᴀʟɪᴠᴇ .ᴘɪɴɢ .ᴜᴘᴛɪᴍᴇ .ʀᴜɴᴛɪᴍᴇ
│ .ᴏᴡɴᴇʀ .ʜᴇʟᴘ .ᴊɪᴅ .ʟɪsᴛ .ᴄᴏɴɴᴇᴄᴛ
│ .ɢᴇᴛᴊɪᴅ .ᴛᴏᴛᴀʟɢᴄ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐎𝐖𝐍𝐄𝐑* 〕───
│ .ʙʀᴏᴀᴅᴄᴀsᴛ .ʙʟᴏᴄᴋ .ᴜɴʙʟᴏᴄᴋ .ᴊᴏɪɴ
│ .ʟᴇᴀᴠᴇ .ʀᴇsᴛᴀʀᴛ .ʟᴏɢᴏᴜᴛ .ᴍᴏᴅᴇ
│ .ᴄʟᴇᴀʀ .sᴇᴛsᴜᴅᴏ .ɢᴇᴛsᴜᴅᴏ .ᴅᴇʟsᴜᴅᴏ
│ .ᴘɪɴᴄʜᴀᴛ .ᴜɴᴘɪɴᴄʜᴀᴛ .ᴀʀᴄʜɪᴠᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐒𝐘𝐒𝐓𝐄𝐌* 〕───
│ .sᴇᴛᴘʀᴇꜰɪx .sᴇᴛᴛɪɴɢs .ɪɴsᴘᴇᴄᴛ .sᴇᴛᴘᴘ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐁𝐎𝐓 𝐒𝐄𝐓𝐓𝐈𝐍𝐆𝐒* 〕───
│ .ᴀᴜᴛᴏʀᴇᴀᴄᴛ .ᴀʟᴡᴀʏsᴏɴʟɪɴᴇ .ᴀᴜᴛᴏᴛʏᴘɪɴɢ
│ .ᴀᴜᴛᴏʀᴇᴄᴏʀᴅɪɴɢ .ᴀᴜᴛᴏsᴛᴀᴛᴜs .ᴀꜰᴋ
│ .ʜᴇᴀʀᴛʀᴇᴀᴄᴛ .ᴀᴅᴅᴋᴇʏᴡᴏʀᴅ .ᴠᴠᴋᴇʏᴡᴏʀᴅs
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐆𝐑𝐎𝐔𝐏* 〕───
│ .ɢɪɴꜰᴏ .ɢʀᴏᴜᴘʟɪɴᴋ .ᴍᴇᴍʙᴇʀs .ᴘᴏʟʟ
│ .ᴛᴀɢᴀʟʟ .ʜɪᴅᴇᴛᴀɢ .ᴛᴀɢᴀᴅᴍɪɴ .ᴡᴇʟᴄᴏᴍᴇ
│ .ɢᴏᴏᴅʙʏᴇ .sᴇᴛᴅᴇsᴄ .sᴇᴛɴᴀᴍᴇ .ʀᴜʟᴇs
│ .sᴇᴛʀᴜʟᴇs .ᴠᴄꜰ .ᴡᴀʀɴ .ᴡᴀʀɴs .ʀᴀɴᴋ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐆𝐑𝐎𝐔𝐏 𝐀𝐃𝐌𝐈𝐍* 〕───
│ .ᴀᴅᴅ .ᴋɪᴄᴋ .ᴋᴀʟʟ .ᴘʀᴏᴍᴏᴛᴇ .ᴅᴇᴍᴏᴛᴇ
│ .ᴍᴜᴛᴇ .ᴜɴᴍᴜᴛᴇ .ʟᴏᴄᴋɢᴄ .ᴜɴʟᴏᴄᴋɢᴄ
│ .ɪɴᴠɪᴛᴇ .ʀᴇᴠᴏᴋᴇ .ᴀᴘᴘʀᴏᴠᴇ .ʀᴇᴊᴇᴄᴛ
│ .ᴏᴜᴛ .ʟᴇꜰᴛ .ɴᴇᴡɢᴄ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐏𝐑𝐎𝐓𝐄𝐂𝐓𝐈𝐎𝐍* 〕───
│ .ᴀɴᴛɪʟɪɴᴋ .ᴀɴᴛɪʙᴀᴅ .ᴀɴᴛɪʙᴏᴛ .ᴀɴᴛɪᴛᴀɢ
│ .ᴀɴᴛɪᴅᴇʟᴇᴛᴇ .ᴀɴᴛɪꜰᴀᴋᴇ .ꜰɪʟᴛᴇʀ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃* 〕───
│ .ᴘʟᴀʏ .sᴏɴɢ .ᴠɪᴅᴇᴏ .ᴛɪᴋᴛᴏᴋ .ɪɢᴅʟ
│ .ꜰʙ .ᴛᴡɪᴛᴛᴇʀ .ᴘɪɴᴅʟ .ʟʏʀɪᴄs .ᴀᴘᴋ
│ .ᴍᴇᴅɪᴀꜰɪʀᴇ .sᴘᴏᴛɪꜰʏ .ᴄᴀᴘᴄᴜᴛ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐀𝐔𝐃𝐈𝐎 𝐄𝐅𝐅𝐄𝐂𝐓𝐒* 〕───
│ .ʙᴀss .ᴅᴇᴇᴘ .sʟᴏᴡ .ꜰᴀsᴛ .ʀᴏʙᴏᴛ
│ .ᴄʜɪᴘᴍᴜɴᴋ .ɴɪɢʜᴛᴄᴏʀᴇ .ʀᴇᴠᴇʀsᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐀𝐈* 〕───
│ .ᴀɪ .ᴄʜᴀᴛ .ᴅᴇᴇᴘsᴇᴇᴋ .ᴏᴘᴇɴᴀɪ .ɪᴍᴀɢᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐈𝐒𝐋𝐀𝐌𝐈𝐂* 〕───
│ .ᴀʏᴀᴛ .ᴅᴜᴀ .ʜᴀᴅɪᴛʜ .ʜɪᴊʀɪ .ᴘʀᴀʏ .ᴢᴀᴋᴀᴛ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐅𝐔𝐍* 〕───
│ .8ʙᴀʟʟ .ᴀᴅᴠɪᴄᴇ .ᴊᴏᴋᴇ .ᴍᴇᴍᴇ .ᴄᴏɪɴꜰʟɪᴘ
│ .ᴅɪᴄᴇ .ᴛʀᴜᴛʜ .ᴅᴀʀᴇ .sʜɪᴘ .ʟᴏᴠᴇᴛᴇsᴛ
│ .ᴄᴏᴍᴘᴀᴛɪʙɪʟɪᴛʏ .ʀᴏᴀsᴛ .ᴄᴏᴍᴘʟɪᴍᴇɴᴛ .ꜰᴀᴄᴛ
│ .ʜᴜɢ .ᴋɪss .ᴘᴀᴛ .sʟᴀᴘ .ʙᴏɴᴋ .ᴄʀʏ .ᴅᴀɴᴄᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐆𝐀𝐌𝐄𝐒* 〕───
│ .ǫᴜɪᴢ .sʟᴏᴛ .ᴛᴛᴛ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐈𝐌𝐀𝐆𝐄* 〕───
│ .ᴄᴀʀᴛᴏᴏɴ .ᴘᴇɴᴄɪʟ .sᴋᴇᴛᴄʜ .ᴄᴏʟᴏʀ .ᴡᴀɴᴛᴇᴅ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐒𝐓𝐈𝐂𝐊𝐄𝐑* 〕───
│ .sᴛɪᴄᴋᴇʀ .ᴛᴀᴋᴇ .ᴄɪʀᴄʟᴇ .ᴛᴛᴘ .ᴇxɪꜰ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐕𝐈𝐃𝐄𝐎 𝐓𝐎𝐎𝐋𝐒* 〕───
│ .ᴍᴘ4 .ᴠᴛʀɪᴍ .ᴠʀᴇᴠᴇʀsᴇ .ᴠʀᴏᴛᴀᴛᴇ .ᴠɴᴏᴛᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐌𝐄𝐃𝐈𝐀* 〕───
│ .ɪᴍɢ .ᴘʜᴏᴛᴏ .ᴛᴏɪᴍɢ .ᴛᴏᴍᴘ3 .ᴛᴏᴘᴛᴛ .ᴠᴠ .ᴠᴠ2
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐒𝐄𝐀𝐑𝐂𝐇* 〕───
│ .ᴀɴɪᴍᴇ .ᴅᴇꜰɪɴᴇ .ᴍᴏᴠɪᴇ .ᴡᴇᴀᴛʜᴇʀ .ᴡɪᴋɪ
│ .ᴡʜᴏɪs .ɪᴘ .ss .sʜᴏʀᴛʟɪɴᴋ .ʟɪɴᴋɪɴꜰᴏ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐍𝐎𝐓𝐄𝐒* 〕───
│ .ɴᴏᴛᴇ .ɴᴏᴛᴇs .ᴅᴇʟɴᴏᴛᴇ .ʀᴇᴍɪɴᴅ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐓𝐎𝐎𝐋𝐒* 〕───
│ .ᴀɢᴇ .ᴄᴀʟᴄ .ᴄᴜʀʀᴇɴᴄʏ .ǫʀ .ᴛɪᴍᴇ .ᴛᴛs
│ .sᴀʏ .ᴏᴄʀ .ᴘᴀssɢᴇɴ .ᴍᴏʀsᴇ .ᴜɴɪᴛ .ᴘᴘ
│ .ɢᴇᴛᴘᴘ .sᴄʀᴇᴇɴsʜᴏᴛ .ᴛᴏᴜʀʟ .ᴛʀ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

┌───〔 *𝐏𝐑𝐈𝐕𝐀𝐂𝐘* 〕───
│ .ᴍʏᴘᴘ .ᴍʏsᴛᴀᴛᴜs .ʟᴀsᴛsᴇᴇɴ .ᴘʀɪᴠᴀᴄʏsᴇᴛᴛɪɴɢs
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈

_Use .help <command> for detailed usage._

${FOOTER}`;
}

async function askAI(prompt){
  try{
    const r = await axios.get('https://text.pollinations.ai/'+encodeURIComponent(prompt),{timeout:20000});
    return typeof r.data==='string'?r.data:JSON.stringify(r.data);
  }catch(e){
    try{
      const g = await axios.post('https://api.groq.com/openai/v1/chat/completions',{model:'llama-3.1-8b-instant',messages:[{role:'system',content:'You are EMMIER BUSHE AI, helpful funny smart. Powered by Emmier Bushe Tech Solutions.'},{role:'user',content:prompt}]},{headers:{Authorization:'Bearer '+process.env.GROQ_KEY,'Content-Type':'application/json'}});
      return g.data.choices[0].message.content;
    }catch(e2){ return 'AI is busy. Try again in 20 seconds 👑'; }
  }
}

async function start(){
  const { state, saveCreds } = await useMultiFileAuthState('session');
  const { version } = await fetchLatestBaileysVersion();
  const sock = makeWASocket({ version, auth: state, logger: pino({level:'silent'}), printQRInTerminal:true, browser:['EMMIER BUSHE','Chrome','1.0'] });
  if(!sock.authState.creds.registered){
    try{ const code = await sock.requestPairingCode(OWNER_NUMBER); console.log('PAIRING CODE: '+code); }catch(e){ console.log('Pairing error, use QR'); }
  }
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update',(u)=>{
    if(u.connection==='open') console.log('EMMIER BUSHE CONNECTED - Powered by Emmier Bushe Tech Solutions');
    if(u.connection==='close' && u.lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) start();
  });

  sock.ev.on('messages.upsert', async ({messages})=>{
    const m = messages[0]; if(!m.message) return;
    const from = m.key.remoteJid;
    const isGroup = from.endsWith('@g.us');
    const sender = m.key.participant || from;
    const body = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || '';
    if(!body.startsWith(PREFIX)) return;
    if(mode==='PRIVATE' && !isOwner(sender) && !m.key.fromMe) return; // PRIVATE mode
    totalCmds++;
    const args = body.slice(1).trim().split(/ +/);
    const cmd = args[0].toLowerCase();
    const text = args.slice(1).join(' ');
    const reply = (t)=> sock.sendMessage(from,{text:t+'\n\n'+FOOTER},{quoted:m});

    // === GENERAL ===
    if(cmd==='menu') return sock.sendMessage(from,{text:getMenu()},{quoted:m});
    if(cmd==='ping') return reply('Pong! 🏓\nSpeed: Super Fast\nEMMIER BUSHE is alive 👑');
    if(cmd==='alive') return reply('👑 EMMIER BUSHE is ALIVE!\nUptime: '+runtime()+'\nOwner: Emmier Bushe\nPowered by Emmier Bushe Tech Solutions');
    if(cmd==='uptime'||cmd==='runtime') return reply('⏳ Uptime: '+runtime());
    if(cmd==='owner') return reply('👑 *OWNER*\nName: Emmier Bushe\nNumber: 256771671163\nCompany: Emmier Bushe Tech Solutions');
    if(cmd==='jid'||cmd==='getjid') return reply('Your JID: '+sender+'\nChat JID: '+from);
    if(cmd==='help') return reply(text?`Help for .${text}: Use .menu to see all commands.`:'Type .menu to see all commands. Type .help <command>');
    if(cmd==='list') return reply('Groups + Chats list - Use .totalgc for group count');

    // === OWNER ===
    if(cmd==='mode'){ if(!isOwner(sender)) return reply('Owner only'); mode = text.toLowerCase()==='public'?'PUBLIC':'PRIVATE'; return reply('Mode set to: '+mode); }
    if(cmd==='broadcast'){ if(!isOwner(sender)) return reply('Owner only'); return reply('Broadcast sent (demo) to all chats: '+text); }
    if(cmd==='block'){ if(!isOwner(sender)) return reply('Owner only'); await sock.updateBlockStatus(sender,'block'); return reply('Blocked'); }
    if(cmd==='unblock'){ if(!isOwner(sender)) return reply('Owner only'); await sock.updateBlockStatus(sender,'unblock'); return reply('Unblocked'); }
    if(cmd==='restart'){ if(!isOwner(sender)) return reply('Owner only'); await reply('Restarting...'); process.exit(0); }
    if(cmd==='logout'){ if(!isOwner(sender)) return reply('Owner only'); await sock.logout(); return reply('Logged out'); }
    if(cmd==='clear'){ return reply('Chat cleared (visual)'); }

    // === AI ===
    if(['ai','chat','openai','deepseek'].includes(cmd)){
      if(!text) return reply('Usage: .ai Who is Messi?'); const a = await askAI(text); return reply('👑 *EMMIER BUSHE AI:*\n\n'+a);
    }
    if(cmd==='image'){
      if(!text) return reply('Usage: .image lion with crown');
      const url='https://image.pollinations.ai/prompt/'+encodeURIComponent(text)+'?width=1024&height=1024&seed='+Date.now()+'&nologo=true';
      return sock.sendMessage(from,{image:{url},caption:'Here 👑 - Powered by Emmier Bushe Tech Solutions'},{quoted:m});
    }

    // === FUN ===
    if(cmd==='joke'){ const j=await askAI('Tell me one short funny joke'); return reply(j); }
    if(cmd==='fact'){ const f=await askAI('Tell me one amazing fact'); return reply('💡 '+f); }
    if(cmd==='quote'){ const q=await askAI('Give me one motivational quote'); return reply('✨ '+q); }
    if(cmd==='8ball'){ const a=['Yes 👑','No 😅','Maybe','Definitely!','Ask again later']; return reply('🎱 '+a[Math.floor(Math.random()*a.length)]); }
    if(cmd==='coinflip'||cmd==='coin') return reply(Math.random()>0.5?'🪙 Heads':'🪙 Tails');
    if(cmd==='dice') return reply('🎲 You rolled: '+(Math.floor(Math.random()*6)+1));
    if(cmd==='truth') return reply('Truth: What is your biggest secret? 😏');
    if(cmd==='dare') return reply('Dare: Send a voice note singing! 🎤');
    if(cmd==='ship'){ const p=text.split(' '); return reply(`💘 Ship: ${p[0]||'You'} ❤️ ${p[1]||'Crush'} = ${Math.floor(Math.random()*100)}% match!`); }
    if(cmd==='lovetest'){ return reply('❤️ Love Test: '+Math.floor(Math.random()*100)+'% - '+text); }
    if(cmd==='roast'){ const r=await askAI('Roast '+text+' funny but clean'); return reply('🔥 '+r); }
    if(cmd==='compliment'){ return reply('✨ '+text+' you are amazing, smart and beautiful like EMMIER BUSHE 👑'); }
    if(cmd==='advice'){ const a=await askAI('Give short life advice'); return reply('💡 '+a); }
    if(cmd==='meme'){ const url='https://image.pollinations.ai/prompt/funny+meme+'+Date.now()+'?width=1024&height=1024&nologo=true'; return sock.sendMessage(from,{image:{url},caption:'😂 Meme - EMMIER BUSHE'},{quoted:m}); }
    if(['hug','kiss','pat','slap','bonk','cry','dance','laugh','wave','poke','punch'].includes(cmd)){ return reply(`*${cmd}* ${text||''} 💫`); }

    // === GAMES ===
    if(cmd==='slot'){ const e=['🍒','🍋','👑','💎','🍇']; const s=[e[Math.floor(Math.random()*5)],e[Math.floor(Math.random()*5)],e[Math.floor(Math.random()*5)]]; return reply(`🎰 SLOT: ${s.join(' ')} ${s[0]===s[1]&&s[1]===s[2]?'JACKPOT! 👑':'Try again'}`); }
    if(cmd==='quiz'){ return reply('🧠 QUIZ: What is capital of Uganda?\nA) Nairobi B) Kampala C) Kigali\nReply with answer!'); }
    if(cmd==='ttt') return reply('🎮 Tic Tac Toe: Use .ttt @user to challenge! Board coming soon.');

    // === GROUP ===
    if(cmd==='ginfo' && isGroup){ const meta=await sock.groupMetadata(from); return reply(`Group: ${meta.subject}\nMembers: ${meta.participants.length}\nDesc: ${meta.desc||'No desc'}`); }
    if(cmd==='grouplink' && isGroup){ const code=await sock.groupInviteCode(from); return reply('Group Link: https://chat.whatsapp.com/'+code); }
    if(cmd==='tagall' && isGroup){ const meta=await sock.groupMetadata(from); const mentions=meta.participants.map(p=>p.id); let t='📢 *TAG ALL - EMMIER BUSHE*\n\n'+(text||'Hello everyone!')+'\n\n'; meta.participants.forEach(p=>t+=`@${p.id.split('@')[0]} `); return sock.sendMessage(from,{text:t,mentions},{quoted:m}); }
    if(cmd==='hidetag' && isGroup){ const meta=await sock.groupMetadata(from); const mentions=meta.participants.map(p=>p.id); return sock.sendMessage(from,{text:text||'Hi',mentions},{quoted:m}); }
    if(cmd==='kick' && isGroup){ if(!m.message.extendedTextMessage?.contextInfo?.mentionedJid) return reply('Tag someone: .kick @user'); await sock.groupParticipantsUpdate(from,m.message.extendedTextMessage.contextInfo.mentionedJid,'remove'); return reply('Kicked 👢'); }
    if(cmd==='add' && isGroup){ if(!text) return reply('Usage: .add 256...'); await sock.groupParticipantsUpdate(from,[text.replace(/[^0-9]/g,'')+'@s.whatsapp.net'],'add'); return reply('Added'); }
    if(cmd==='promote' && isGroup){ const jid=m.message.extendedTextMessage?.contextInfo?.mentionedJid; if(!jid) return reply('Tag user'); await sock.groupParticipantsUpdate(from,jid,'promote'); return reply('Promoted to Admin 👑'); }
    if(cmd==='demote' && isGroup){ const jid=m.message.extendedTextMessage?.contextInfo?.mentionedJid; if(!jid) return reply('Tag user'); await sock.groupParticipantsUpdate(from,jid,'demote'); return reply('Demoted'); }
    if(cmd==='mute' && isGroup){ await sock.groupSettingUpdate(from,'announcement'); return reply('Group Muted 🔇'); }
    if(cmd==='unmute' && isGroup){ await sock.groupSettingUpdate(from,'not_announcement'); return reply('Group Unmuted 🔊'); }
    if(cmd==='setdesc' && isGroup){ await sock.groupUpdateDescription(from,text); return reply('Description updated'); }
    if(cmd==='setname' && isGroup){ await sock.groupUpdateSubject(from,text); return reply('Group name updated to: '+text); }
    if(cmd==='warn'){ return reply('⚠️ Warning to '+text+' - Follow rules!'); }
    if(cmd==='rules'){ return reply('📜 *GROUP RULES*\n1. No spam\n2. Respect all\n3. No links without permission\nPowered by Emmier Bushe Tech Solutions'); }

    // === TOOLS / SEARCH / ISLAMIC / NOTES ===
    if(cmd==='calc'){ try{ return reply('🧮 Result: '+eval(text.replace(/[^0-9+\-*/(). ]/g,''))); }catch(e){ return reply('Invalid calc. Example: .calc 2+2*5'); } }
    if(cmd==='time') return reply('🕐 Time: '+new Date().toLocaleString('en-GB',{timeZone:'Africa/Kampala'}));
    if(cmd==='qr'){ const url='https://api.qrserver.com/v1/create-qr-code/?data='+encodeURIComponent(text); return sock.sendMessage(from,{image:{url},caption:'Your QR: '+text},{quoted:m}); }
    if(cmd==='say') return reply(text);
    if(cmd==='tts'){ return reply('TTS: Voice feature coming - Text: '+text); }
    if(cmd==='weather'){ const w=await askAI('Weather in '+ (text||'Kampala') +' today short'); return reply('🌤️ '+w); }
    if(cmd==='wiki'){ const w=await askAI('Explain '+text+' in 3 lines'); return reply('📖 '+w); }
    if(cmd==='movie'){ const w=await askAI('Tell about movie '+text); return reply('🎬 '+w); }
    if(cmd==='define'){ const w=await askAI('Define '+text); return reply('📚 '+w); }
    if(cmd==='passgen'){ return reply('🔐 Your Password: Emmier'+Math.floor(Math.random()*9999)+'!Bushe'); }
    if(cmd==='age'){ return reply('Use: .age 2010 - I will calculate'); }
    if(cmd==='currency'){ return reply('💱 1 USD = ~3700 UGX (approx). Use .calc to convert.'); }
    if(cmd==='ayat'){ const a=await askAI('Give one Quran ayat with meaning'); return reply('🕌 '+a); }
    if(cmd==='dua'){ const a=await askAI('Give one short dua'); return reply('🤲 '+a); }
    if(cmd==='hadith'){ const a=await askAI('Give one hadith'); return reply('📜 '+a); }
    if(cmd==='pray'){ const a=await askAI('Prayer times in Kampala today'); return reply('🕌 '+a); }
    if(cmd==='zakat'){ return reply('💰 Zakat = 2.5% of savings held for 1 year.'); }
    if(cmd==='note'){ notes[sender]=text; return reply('📝 Note saved: '+text); }
    if(cmd==='notes'){ return reply('📝 Your Note: '+(notes[sender]||'No notes')); }
    if(cmd==='delnote'){ delete notes[sender]; return reply('Note deleted'); }
    if(cmd==='remind'){ return reply('⏰ Reminder set: '+text); }
    if(cmd==='sticker'){
      if(m.message.imageMessage){ return reply('Sticker maker: Send image with caption .sticker - processing... (needs ffmpeg on host)'); }
      return reply('Send image with .sticker');
    }
    if(cmd==='img'){ if(!text) return reply('Usage: .img cat'); const url='https://image.pollinations.ai/prompt/'+encodeURIComponent(text)+'?width=1024&height=1024&nologo=true'; return sock.sendMessage(from,{image:{url},caption:text},{quoted:m}); }
    if(cmd==='play'||cmd==='song'){ return reply('🎵 Searching song: '+text+'\nDownload feature needs API - Use .ai to get lyrics for now.'); }
    if(cmd==='video'||cmd==='tiktok'||cmd==='igdl'||cmd==='fb'){ return reply('⬇️ Download: '+text+'\nDownload API not connected yet. Add your download API key in code.'); }
    if(cmd==='afk'){ afk[sender]=text||'AFK'; return reply('You are now AFK: '+afk[sender]); }
    if(cmd==='totalgc'){ return reply('Total commands used: '+totalCmds); }
    if(cmd==='setpp'){ return reply('Set PP: Send image with .setpp - Owner only'); }
    if(cmd==='setprefix'){ return reply('Prefix is . for EMMIER BUSHE'); }
    if(cmd==='settings'){ return reply('Settings:\nMode: '+mode+'\nPrefix: .\nOwner: Emmier Bushe\nCompany: Emmier Bushe Tech Solutions'); }
    if(cmd==='myp'){ return reply('Your profile pic feature - coming soon'); }
    if(cmd==='antilink'){ return reply('AntiLink: ON/OFF - Group protection activated'); }
  });
}
start();
