const songList = [
    {
        title: 'party',
        artist: 'anon1',
        src: 'songs/song1.mp3',
        coverImg: 'images/party.jpg'
    },
    {
        title: 'hiphop',
        artist: 'OG',
        src: 'songs/song2.mp3',
        coverImg: 'images/hiphop.jpg'
    },
    {
        title: 'vibe',
        artist: 'Karen',
        src: 'songs/song3.mp3',
        coverImg: 'images/vibe.jpg'
    },
]

const audio = document.getElementById('audio')
const cover = document.getElementById('cover')
const title = document.getElementById('title')
const artist = document.getElementById('artist') 
const playBar = document.getElementById('play-bar')
const currentTimeDisplay = document.getElementById('current-time')
const totalTimeDisplay = document.getElementById('total-time')
const rewindBtn = document.getElementById('rewind')
const playBtn = document.getElementById('play-button')
const playBtnIcon = document.getElementById('play-icon')
const forwardBtn = document.getElementById('forward')
const volMuteBtn = document.getElementById('volume-mute')
const volIcon = document.getElementById('volume-icon')
const volControl = document.getElementById('volume-control')

// ========== SETUP =============

let songindex = 0

const loadSong = (index) => {
    const song = songList[index]

    audio.src = song.src
    cover.src = song.coverImg
    cover.alt = song.title + ' cover'
    title.textContent = song.title
    artist.textContent = song.artist

}

loadSong(songindex)

// ============== MUSIC CONTROL ===============   

// ==== PLAY SONG ====
// play loaded song
// swap play icon to pause icon
// set attribute to pause

const playSong = () => {
    audio.play()
    playBtnIcon.classList.replace('bi-play-fill','bi-pause-fill')
    playBtn.setAttribute('aria-label','Pause')
}

// ==== PAUSE SONG ====
// pause playing song
// replace pause icon with play
// set aria label to play

const pauseSong = () => {
    audio.pause()
    playBtnIcon.classList.replace('bi-pause-fill','bi-play-fill')
    playBtn.setAttribute('aria-label','Play')
}

// ==== CONNECT BUTTON ====
// after button is clicked(event)
// if song is paused -> call playsong fn
// else call pauseSong fn

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        playSong()
    } else {
        pauseSong()
    }
})

// ============== PREVIOUS/NEXT =================

// ==== NEXT SONG ====
// 0 -> 1 -> 2
// increment songindex so that next song in song list is selected
// if songindex hits songList.length - 1, then set songindex to 0
// call loadSong on songindex and playSong fns
const nextSong = () => {
    songindex++
    if (songindex > songList.length - 1) {
        songindex = 0
    }
    loadSong(songindex)
    playSong()
} 

// ==== PREVIOUS SONG ====
// 2 -> 1 -> 0
// decrement song index
// if songindex less than 0 then songindex = songList.length - 1
// call loadSong and playSong
const previousSong = () => {
    songindex--
    if (songindex < 0) {
        songindex = songList.length - 1
    }
    loadSong(songindex)
    playSong()
}

// ==== REWIND BUTTON ====
rewindBtn.addEventListener('click', previousSong)

// ==== FORWARD BUTTON ====
forwardBtn.addEventListener('click', nextSong)


// =========== PLAYBAR AND TIME ====================

// ==== FORMAT TIME ====
// helper function to format time
// take in time in seconds
// divide by 60 to get minutes
// mod 60 to get remained seconds
// return mins:seconds
const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return mins + ':' + String(secs).padStart(2,'0')
} 

// ==== SET TOTAL TIME ====
// action after song loads(loadedmetadata event)
// set playbar max attribute value as audio duration
// Set totaltime formated to show total time in webpage
audio.addEventListener('loadedmetadata', () => {
    playBar.max = audio.duration
    totalTimeDisplay.textContent = formatTime(audio.duration)
})

// ==== UPDATE SONG TIME ====
// action set while song is playing(event)
// set playBar value attribute value as audio's currentTime
// set song time to go along with time
audio.addEventListener('timeupdate',() => {
    playBar.value = audio.currentTime
    //cosmetic update, totally skippable
    const ratio = audio.currentTime / audio.duration || 0
    playBar.parentElement.style.setProperty('--bs-range-fill', ratio)
    // cosmetic update ends (above 2 lines)
    currentTimeDisplay.textContent = formatTime(audio.currentTime)
})

// ==== UPDATE PLAYBAR ====
// action set playbar value to match audio timing on input(event)
// set current time to match the playbar value when on input
playBar.addEventListener('input',() => {
    audio.currentTime = playBar.value
})

// ============= VOLUME CONTROLS ======================
// ==== HELPER FUNCTION ====
// check for mute status
// if muted set vol control value to 0, vol mute icon
// else set vol control to user input 
const setMuted = (isMuted) => {
    audio.muted = isMuted
    if (isMuted) {
        volIcon.classList.replace('bi-volume-up','bi-volume-mute')
        volMuteBtn.setAttribute('aria-label','Unmute')
    } else {
        volIcon.classList.replace('bi-volume-mute','bi-volume-up')
        volMuteBtn.setAttribute('aria-label','Mute')
    }
}

// ==== VOLUME MUTE ====
// when clicked on the volume button, set audio to mute
// change the vol icon to mute icon
volMuteBtn.addEventListener('click',() => {
    setMuted(!audio.muted)
})

// ==== VOLUME CONTROL ====
// Set audio.volume to input's current value
volControl.addEventListener('input',() => {
    audio.volume = Number(volControl.value)
    if (audio.muted) {
        setMuted(false)
    }
})

// ================= AUTOPLAY NEXT SONG ===========================
// Plays next song after song ends
audio.addEventListener('ended', nextSong)

