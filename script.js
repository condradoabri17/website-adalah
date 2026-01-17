const slides=document.querySelectorAll('.slide')
let idx=0
function go(n){slides[idx].classList.remove('active');idx=n;slides[idx].classList.add('active')}
slides[0].addEventListener('click',()=>{
  go(1)
})


const grid=document.getElementById('grid')
for(let i=0;i<9;i++){
  const d=document.createElement('div')
  d.className='cell'

  if(i===0 || i===8){
    d.innerHTML='❤'
  }else if(i === 4){
    d.innerHTML=''
    d.style.cursor='pointer'
    d.onclick=()=>{
      d.innerHTML='❤'
    setTimeout(()=>go(2),800)
    }
  }else{
    d.innerHTML='×'
    d.style.color='rgba(228,68,68,.6)'
    d.style.fontSize='28px'
    d.style.fontWeight='300'
  }

  grid.appendChild(d)
}

slides[2].addEventListener('click',()=>{
  go(3)
})

/* ===== SPECIAL CARD (5 GAMBAR + TEKS + AUTO NEXT SLIDE) ===== */

const specialData = [
  {
    img: 'card/cat-cute.gif',
    text: 'Trimakasihh ya udah berusaha menjadi yang TERBAIK 🤍'
  },
  {
    img: 'card/sticker_22.gif',
    text: 'Kamu kesayangan aku, gaada yang bisa gantiin kamu, akuu selamanya milik kamu 🌸'
  },
  {
    img: 'card/goma-cat.gif',
    text: 'Aku BAHAGIA bersama kamu. Kamu ga pernah nyakitin aku kamu segalanya buat aku 🫶'
  },
  {
    img: 'card/sticker_21.gif',
    text: 'Trimakasih yaa udah menjadi rumah buat akuu 🏡'
  },
  {
    img: 'card/i-love-you-my-heart.gif',
    text: 'Bersama kamuu adalahhh momen yang paling aku tunggu aku sayanggg banget sama kamuuu selaluu...😊'
  },
  {
    img: 'card/i-love-you.gif',
    text: 'Jangan pernah insicure yaa, kamuuu cantikk, kamuuu pintarrr, kamuu hebatt, gaaadaa wanita lain yang bisa nandingin kamu dimata aku....😘'
  },
  {
    img: 'card/milk-and-mocha-bear-cute.gif',
    text: 'Kamu tau lagu sempurna gak? lagu itu dibuat untuk kamu lohh karenaa kamuu itu SEMPURNA...🤍'
  },
  {
    img: 'card/milk-and-mocha-milk-mocha.gif',
    text: 'i wanna with you FOREVER...🤗'
  },
  {
    img: 'card/nih.gif',
    text: 'Ayanggg aku gabolehhh gaenakann ama akuu yaaa, kamuu udah bagian dari aku, kamu susah aku susah, kamu senangg aku senanggg...❤️'
  },
    {
    img: 'card/sticker_3.gif',
    text: 'Semua orang butuhin kamuu, kamu adalah anugerah untuk semua orang yang sayanggg ama kamu, jadi jangan selalu berpikir untuk pergi terlalu cepat....😊'
  },
  {
    img: 'card/7ad8d8c05632e4cbc247755dd6faa576.gif',
    text: 'kenapa aku sayanggg banget sama kamu? kamuuu adalah anugerah buat aku, kamuu banyak bikin aku berubahh, aku beruntung punya pacar kaya kamuuu....😍'
  },
  {
    img: 'card/690112ee0a6bff317a5db2633e231073.gif',
    text: 'Dont insicure, because i always proud of you....🤩'
  },
  {
    img: 'card/bubu-dudu-kisses.gif',
    text: 'Jaga kesehatan yaaa, aku pengen lihat ayang aku always tersenyum, kalau kamu sakit aku sedih😔....'
  },
    {
    img: 'card/elated-happiness.gif',
    text: 'Jangan pernah nyalahin diri kamuuu aku akan selalu berusaha untuk menjadi orang yang paling mengerti kamu....🫂'
  },
    {
    img: 'card/sparkling-heart-heart-pounding.gif',
    text: 'kalau sedih datang ke aku yaaw biar aku peyukkk......🤗'
  },
  {
    img: 'card/sticker_22.avif',
    text: 'Aku mau terus sama kamu, selamanya 💖'
  }
]

let sp = 0
const imgEl = document.getElementById('specialImg')
const textEl = document.getElementById('specialText')
const dotBtn = document.getElementById('nextSpecial')

dotBtn.onclick = () => {

  // jika sudah gambar ke-5 → pindah ke slide berikutnya
  if (sp === specialData.length - 1) {
    go(4) // slide SETELAH special card
    return
  }

  imgEl.classList.add('fade')
  textEl.style.opacity = 0

  setTimeout(() => {
    sp++
    imgEl.src = specialData[sp].img
    textEl.textContent = specialData[sp].text

    imgEl.classList.remove('fade')
    textEl.style.opacity = 1
  }, 300)
}




/* ===== MUSIC PLAYER ===== */

const playlist = [
  {
    title: 'Blue',
    artist: 'Yung Kai',
    src: 'song/blue.mp3',
    cover: 'song/blue.jpg',
    note: 'Nahh this is lagu jaman PDKT wkwkwkw. Waktu aku lagi PDKT ama kamu lagu ini lagi viral. Makanya tiap dengerin lagu ini keingat kamunya hehehehe...'
  },
  {
    title: 'Komang',
    artist: 'Raim Laode',
    src: 'song/Komang.mp3',
    cover: 'song/komang.jpg',
    note: 'Nahhh this is lagu ter the best dalam hubungan kita. Aku tiap denger ini bener-bener ingat kamu aplaagi momen terindah itu heheheh...❤️❤️'
  },
  {
    title: 'Lesung Pipi',
    artist: 'Raim Laode',
    src: 'song/lesung-pipi.mp3',
    cover: 'song/lesung pipi.jpg',
    note: 'Ini juga lagu the best. kayanya bisa dibilang ini lagu kebangsaan kita dehh hahahaha...💕'

  },
  {
    title: 'Pilihanku',
    artist: 'MALIQ & D Essentials',
    src: 'song/pilihanku.mp3',
    cover: 'song/maliq1.jpg',
    note: 'kalau ini gatauu ajaa, tiap dengar ini bawaannya keingat kamu mulu hihihih...💕'

  },
    {
    title: 'My Luv <3',
    artist: 'Luv4her',
    src: 'song/my luv.mp3',
    cover: 'song/my luv.jpg',
    note: 'Aku ingett pas pertama kali ngepost kamu aku pakai lagu ini, sampai-sampai nama kontak kamu terinspirasi dari judul lagu ini heheheh....🤗'

  }
  
]

let currentSong = 0
let isPlaying = false

const audio = document.getElementById('audio')
const playBtn = document.getElementById('playBtn')
const musicName = document.getElementById('musicName')
const musicArtist = document.getElementById('musicArtist')
const musicCover = document.getElementById('musicCover')

function loadSong(index){
  const song = playlist[index]

  audio.src = song.src
  musicName.textContent = song.title
  musicArtist.textContent = song.artist
  musicCover.src = song.cover
  songNote.textContent = song.note

  // 👉 tampilkan tombol merah HANYA di lagu terakhir
  if(index === playlist.length - 1){
    nextPapBtn.style.display = 'block'
  }else{
    nextPapBtn.style.display = 'none'
  }
}



function togglePlay(){
  if(!isPlaying){
    audio.play()
    playBtn.textContent = '⏸'
  }else{
    audio.pause()
    playBtn.textContent = '▶'
  }
  isPlaying = !isPlaying
}

function nextSong(){
  currentSong = (currentSong + 1) % playlist.length
  loadSong(currentSong)
  audio.play()
  playBtn.textContent = '⏸'
  isPlaying = true
}

function prevSong(){
  currentSong = (currentSong - 1 + playlist.length) % playlist.length
  loadSong(currentSong)
  audio.play()
  playBtn.textContent = '⏸'
  isPlaying = true
}

const songNote = document.getElementById('songNote')
const nextPapBtn = document.getElementById('nextPap')
nextPapBtn.onclick = () => {
  go(5) // index slide PAP (sesuaikan kalau beda)
}


document.getElementById('prevBtn').addEventListener('click', prevSong)
document.getElementById('playBtn').addEventListener('click', togglePlay)
document.getElementById('nextBtn').addEventListener('click', nextSong)


loadSong(currentSong)

const papData = [
  { img: 'pap/pap5.jpg', text: 'Pap favorit nomor 1 🤍' },
  { img: 'pap/pap (1).jpg', text: 'Yang ini bikin aku senyum hehe 😊' },
  { img: 'pap/pap (2).jpg', text: 'Pap kesayangan aku 💕' },
  { img: 'pap/pap (3).jpg', text: 'Lucu banget kamu di sini 😭❤️' },
  { img: 'pap/pap4.png', text: 'Pap TERFAVORIT sepanjang masa 🫶' }
]

let papIndex = 0
const papImg = document.getElementById('papImg')
const papText = document.getElementById('papText')
const nextPapImg = document.getElementById('nextPapImg')

nextPapImg.onclick = () => {

  if(papIndex === papData.length - 1){
    momentIndex = 0              // 🔥 RESET
    momentImg.src = momentsData[0]
    go(6)
    return
  }

  papIndex++
  papImg.src = papData[papIndex].img
  papText.textContent = papData[papIndex].text
}



const momentsData = [
  'moment/moment (1).jpg',
  'moment/moment (2).jpg',
  'moment/moment (3).jpg',
  'moment/moment (4).jpg',
  'moment/moment (5).jpg',
  'moment/moment (6).jpg',
  'moment/moment (7).jpg',
  'moment/moment (8).jpg',
  'moment/moment (9).jpg',
  'moment/moment (10).jpg',
  'moment/moment (11).jpg',
  'moment/moment (12).jpg',
  'moment/moment (13).jpg'
]

let momentIndex = 0
const momentImg = document.getElementById('momentImg')
const nextMomentBtn = document.getElementById('nextMoment')

nextMomentBtn.onclick = () => {

  // jika sudah foto terakhir → lanjut slide berikutnya
  if(momentIndex === momentsData.length - 1){
    go(7) // SESUAIKAN dengan index slide setelah moments
    return
  }

  momentImg.classList.add('fade')

  setTimeout(()=>{
    momentIndex++
    momentImg.src = momentsData[momentIndex]
    momentImg.classList.remove('fade')
  },300)
}


    
