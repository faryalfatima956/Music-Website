let songs = ["paulyudin-piano-piano-music-508963 (2).mp3", "folk_acoustic-the-beat-of-nature-122841.mp3", "watermello-lofi-chill-lofi-girl-lofi-488388.mp3","viacheslavstarostin-acoustic-guitar-music-467793.mp3","gr0za-rap-rap-beat-beats-music-471184.mp3","bombinsound-hip-hop-background-512485.mp3"];
let titles = ["Piano Music", "The Beat of Nature", "Lofi Chill","Acoustic Guitar Music","Rap Beat", "Hip-Hop Background"];

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let progress = document.getElementById("progress");
let volume = document.getElementById("volume");
let playBtn = document.getElementById("playBtn");
let time = document.getElementById("time");

let songDivs = document.querySelectorAll(".song");

let currentSong = 0;

function formatTime(sec) {
    let m = Math.floor(sec / 60);
    let s = Math.floor(sec % 60);
    if (s < 10) s = "0" + s;
    return m + ":" + s;
}

function playSong(index) {
    currentSong = index;
    audio.src = songs[index];
    audio.play();
    title.innerText = titles[index];
    playBtn.innerText = "⏸";

    songDivs.forEach(s => s.classList.remove("active"));
    songDivs[index].classList.add("active");
}

function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸";
    } else {
        audio.pause();
        playBtn.innerText = "▶";
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    playSong(currentSong);
}


function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    playSong(currentSong);
}


audio.ontimeupdate = function () {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    time.innerText =
        formatTime(audio.currentTime) + " / " + formatTime(audio.duration || 0);
};

progress.oninput = function () {
    audio.currentTime = (progress.value / 100) * audio.duration;
};


volume.oninput = function () {
    audio.volume = volume.value;
};