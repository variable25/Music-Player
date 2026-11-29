const songs = [
    {
        title: "inspire",
        artist: "Anon1",
        src: "songs/song1.mp3",
        cover: "images/vibe.jpg"
    },
    {
        title: "party",
        artist: "Santa",
        src: "songs/song2.mp3",
        cover: "images/party.jpg"
    },
    {
        title: "groove",
        artist: "Disko Jocky",
        src: "songs/song3.mp3",
        cover: "images/hiphop.jpg"
    }
]

let songindex = 0

const cover = document.getElementById("cover")
const title = document.getElementById("title")
const artist = document.getElementById("artist")
const playbar = document.getElementById("play-bar")
const currentTimeEl = document.getElementById("current-time")
const totalTimeEl = document.getElementById("total-time")
const rewind = document.getElementById("rewind")
const playBtn = document.getElementById("play-button")
const playIcon = document.getElementById('play-icon')
const forward = document.getElementById("forward")
const volumeMute = document.getElementById("volume-mute")
const volumeControl = document.getElementById("volume-control")
const audio = document.getElementById('audio')
const volIcon = document.getElementById('volume-icon')


let loadSong = (index) => {
    const song = songs[index]

    title.textContent = song.title
    artist.textContent = song.artist
    cover.src = song.cover
    cover.alt = song.title + 'cover'
    audio.src = song.src

}

let playSong = () => {
    audio.play()
    playIcon.classList.replace('bi-play-fill','bi-pause-fill')
    playBtn.setAttribute('aria-label','Pause')
}

let pauseSong = () => {
    audio.pause()
    playIcon.classList.replace('bi-pause-fill','bi-play-fill')
    playBtn.setAttribute('aria-label','Play')
}

playBtn.addEventListener('click', () => {
    if (audio.paused) {
        playSong()
    } else {
        pauseSong()
    }
})

loadSong(songindex)

const nextSong = () => {
    songindex++
    if (songindex > songs.length - 1) {
        songindex = 0
    }
    loadSong(songindex)
    playSong()
}

const prevSong = () => {
    songindex--
    if(songindex < 0){
        songindex = songs.length - 1
    }
    loadSong(songindex)
    playSong()
}

forward.addEventListener('click', nextSong)
rewind.addEventListener('click', prevSong)

const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return mins + ':' + String(secs).padStart(2, '0')  
}

audio.addEventListener('loadedmetadata', () => {
    playbar.max = audio.duration
    totalTimeEl.textContent = formatTime(audio.duration)
})

audio.addEventListener('timeupdate', () => {
    playbar.value = audio.currentTime
    const ratio = audio.currentTime / audio.duration || 0
    playbar.parentElement.style.setProperty('--bs-range-fill', ratio)
    currentTimeEl.textContent = formatTime(audio.currentTime)
})

playbar.addEventListener('input', () => {
    audio.currentTime = playbar.value
})

volumeControl.addEventListener('input', () => {
    audio.volume = Number(volumeControl.value)
})

audio.addEventListener('ended', nextSong)

volumeMute.addEventListener('click', () => {
    audio.muted = !audio.muted

    if(audio.muted){
        volIcon.classList.replace('bi-volume-up', 'bi-volume-mute')
        volumeMute.setAttribute('aria-label', 'Unmute')
    }else{
        volIcon.classList.replace('bi-volume-mute','bi-volume-up')
        volumeMute.setAttribute('aria-label','Mute')
    }
})