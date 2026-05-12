const songs = [
    { 
        id: 1, 
        title: "Hey Vaada Vaada", 
        artist: "D Imman, Jiva", 
        album: "Kacheri Aarambam", 
        cover: "https://picsum.photos/id/11/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561504/Hey_Vaada_Vaada___Tamil_Video_SOng___Kacheri_Aarambam___Jiva___Poonam_bajwa___D_Imman_MP3_320K_ahkweo.mp3" 
    },
    { 
        id: 2, 
        title: "Kannu Kulla Nikkura", 
        artist: "Cute Love Album", 
        album: "School Love", 
        cover: "https://picsum.photos/id/22/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561504/Kannu_kulla_nikura_school_cute_love_school_love_album_song_tamil_album_song_MP3_320K_jcv8vj.mp3" 
    },
    { 
        id: 3, 
        title: "Mustafa Mustafa", 
        artist: "A.R. Rahman", 
        album: "Live in Chennai", 
        cover: "https://picsum.photos/id/33/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561503/Mustafa_Mustafa_-_A.R._Rahman_Live_in_Chennai_MP3_320K_s4xvfc.mp3" 
    },
    { 
        id: 4, 
        title: "Kadhale Kadhale", 
        artist: "Hiphop Tamizha", 
        album: "Indru Netru Naalai", 
        cover: "https://picsum.photos/id/44/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561503/Kadhale_Kadhale_Video_Song___Indru_Netru_Naalai___Vishnu_Vishal___Mia_George___Hiphop_Tamizha_MP3_320K_nr60na.mp3" 
    },
    { 
        id: 5, 
        title: "Iragai Poley", 
        artist: "Yuvan Shankar Raja", 
        album: "Naan Mahaan Alla", 
        cover: "https://picsum.photos/id/55/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561503/Iragai_Poley_Official_Video_Song___Naan_Mahaan_Alla___Karthi___Kajal_Aggarwal___Yuvan_Shankar_Raja_MP3_320K_lnivka.mp3" 
    },
    { 
        id: 6, 
        title: "Kodi Aruvi Kottuthe", 
        artist: "Sean Roldan", 
        album: "Mehandi Circus", 
        cover: "https://picsum.photos/id/66/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561499/Kodi_Aruvi_Kottuthe_Song___Mehandi_Circus_Movie___Tamil_HD_Video_Songs_MP3_320K_b3f3ig.mp3" 
    },
    { 
        id: 7, 
        title: "Inna Mylu", 
        artist: "Britto Michael", 
        album: "LIFT", 
        cover: "https://picsum.photos/id/77/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561497/Inna_Mylu_Video_Song___LIFT___Sivakarthikeyan___Kavin___Amritha___Vineeth___Britto_Michael___Hepzi_MP3_320K_zrajau.mp3" 
    },
    { 
        id: 8, 
        title: "So Baby", 
        artist: "Anirudh Ravichander", 
        album: "Doctor", 
        cover: "https://picsum.photos/id/88/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561497/So_Baby_From__Doctor__MP3_320K_dlstjt.mp3" 
    },
    { 
        id: 9, 
        title: "Friendship Remix", 
        artist: "DJ Pasupathi", 
        album: "Remix", 
        cover: "https://picsum.photos/id/99/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561496/Friendship--_remix_song_in_tamil____devil_dj_pasupathi_MP___remix_song_in_tamil_MP3_320K_xtwvfm.mp3" 
    },
    { 
        id: 10, 
        title: "Rakita Rakita", 
        artist: "Santhosh Narayanan", 
        album: "Jagame Thandhiram", 
        cover: "https://picsum.photos/id/103/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561496/Jagame_Thandhiram_-_Rakita_Rakita_Video_Dhanush__SanthoshNarayanan__KarthikSubbaraj_MP3_320K_v8v6xu.mp3" 
    },
    { 
        id: 11, 
        title: "Theruvoram", 
        artist: "Tamil Romantic Album", 
        album: "Theruvoram", 
        cover: "https://picsum.photos/id/111/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561495/Tamil_Romantic_Album_song___Theruvoram___Tamil_Love_Song___Tamil_Latest_Song___GADGET_LOVERS_MP3_320K_jujaax.mp3" 
    },
    { 
        id: 12, 
        title: "En Chellakuttiye BGM", 
        artist: "BGM", 
        album: "Ringtone", 
        cover: "https://picsum.photos/id/124/300/300", 
        url: "https://res.cloudinary.com/dqedgx4t8/video/upload/q_auto/f_auto/v1778561490/en_chellakuttiye_bgm_ringtone___download_link_MP3_160K_nu4mit.mp3" 
    }
];

// DOM Elements
const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBarFill = document.getElementById('progress-bar-fill');
const progressBarBg = document.getElementById('progress-bar-bg');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeBarFill = document.getElementById('volume-bar-fill');
const volumeBarBg = document.getElementById('volume-bar-bg');

const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');

const quickGrid = document.getElementById('quick-grid');
const cardsGrid = document.getElementById('cards-grid');
const songListBody = document.getElementById('song-list-body');
const mainContent = document.querySelector('.main-content');
const topbar = document.querySelector('.topbar');
const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');

// State
let currentSongIndex = 0;
let isPlaying = false;

// Initialize the app
function init() {
    renderQuickPicks();
    renderTopMixes();
    renderSongList();
    loadSong(songs[0]);
    setupEventListeners();
}

function renderQuickPicks() {
    // Render first 6 songs in quick picks
    const quickSongs = songs.slice(0, 6);
    quickGrid.innerHTML = quickSongs.map((song, index) => `
        <div class="quick-card" onclick="playSongIndex(${index})">
            <img src="${song.cover}" alt="${song.title}">
            <div class="title">${song.title}</div>
            <div class="card-play-btn" style="position: absolute; right: 16px; bottom: 16px; opacity: 0; box-shadow: 0 4px 12px rgba(0,0,0,0.5);">
                <i class="fa-solid fa-play" style="color: #000; font-size: 16px;"></i>
            </div>
        </div>
    `).join('');
}

function renderTopMixes() {
    // Render next 5 songs
    const topSongs = songs.slice(6, 11);
    cardsGrid.innerHTML = topSongs.map((song, idx) => {
        const actualIndex = idx + 6;
        return `
        <div class="card" onclick="playSongIndex(${actualIndex})">
            <img src="${song.cover}" alt="${song.title}">
            <div class="card-title">${song.title}</div>
            <div class="card-desc">${song.artist}</div>
            <div class="card-play-btn">
                <i class="fa-solid fa-play"></i>
            </div>
        </div>
        `;
    }).join('');
}

function renderSongList() {
    songListBody.innerHTML = songs.map((song, index) => `
        <tr class="song-row" id="song-row-${index}" onclick="playSongIndex(${index})">
            <td>
                <span class="index-number">${index + 1}</span>
                <i class="fa-solid fa-play play-icon"></i>
                <div class="equalizer">
                    <div class="bar"></div>
                    <div class="bar"></div>
                    <div class="bar"></div>
                    <div class="bar"></div>
                </div>
            </td>
            <td>
                <div class="title-cell">
                    <img src="${song.cover}" alt="${song.title}">
                    <div class="title-info">
                        <span class="title">${song.title}</span>
                        <span class="artist">${song.artist}</span>
                    </div>
                </div>
            </td>
            <td class="td-album">${song.album}</td>
            <td class="td-date">Just now</td>
            <td class="td-duration">3:45</td>
        </tr>
    `).join('');
}

function loadSong(song) {
    audioPlayer.src = song.url;
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentCover.src = song.cover;

    // Update active row
    document.querySelectorAll('.song-row').forEach(row => row.classList.remove('playing'));
    const activeRow = document.getElementById(`song-row-${currentSongIndex}`);
    if (activeRow) activeRow.classList.add('playing');
    
    // Change background gradient based on cover image (simulation)
    const randomColors = ['#450af5', '#e91429', '#ffa42b', '#1db954', '#8e24aa', '#e65100'];
    const randomColor = randomColors[song.id % randomColors.length];
    mainContent.style.background = `linear-gradient(to bottom, ${randomColor}80, #121212 300px)`;
}

function playSong() {
    audioPlayer.play();
    isPlaying = true;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    updateActiveRowIcons();
}

function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    updateActiveRowIcons();
}

function updateActiveRowIcons() {
    document.querySelectorAll('.song-row').forEach(row => {
        const icon = row.querySelector('.play-icon');
        if(row.classList.contains('playing')) {
            if (isPlaying) {
                row.classList.remove('paused');
                icon.className = 'fa-solid fa-pause play-icon';
            } else {
                row.classList.add('paused');
                icon.className = 'fa-solid fa-play play-icon';
            }
        } else {
            row.classList.remove('paused');
            icon.className = 'fa-solid fa-play play-icon';
        }
    });
}

function playSongIndex(index) {
    if (currentSongIndex === index) {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    } else {
        currentSongIndex = index;
        loadSong(songs[currentSongIndex]);
        playSong();
    }
}

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    loadSong(songs[currentSongIndex]);
    playSong();
}

function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(songs[currentSongIndex]);
    playSong();
}

function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    if (isNaN(duration)) return;
    
    const progressPercent = (currentTime / duration) * 100;
    progressBarFill.style.width = `${progressPercent}%`;

    // Format time
    const formatTime = (time) => {
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    currentTimeEl.textContent = formatTime(currentTime);
    totalTimeEl.textContent = formatTime(duration);
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / width) * duration;
}

function setVolume(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const volume = clickX / width;
    
    audioPlayer.volume = volume;
    volumeBarFill.style.width = `${volume * 100}%`;
}

function setupEventListeners() {
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);

    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', nextSong);

    progressBarBg.addEventListener('click', setProgress);
    volumeBarBg.addEventListener('click', setVolume);

    // Scroll effect for topbar
    mainContent.addEventListener('scroll', () => {
        if (mainContent.scrollTop > 50) {
            topbar.classList.add('scrolled');
        } else {
            topbar.classList.remove('scrolled');
        }
    });

    // Add CSS logic for quick card hover play btn display
    document.querySelectorAll('.quick-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.querySelector('.card-play-btn').style.opacity = '1';
        });
        card.addEventListener('mouseleave', () => {
            card.querySelector('.card-play-btn').style.opacity = '0';
        });
    });

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('show');
    });

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('show');
    });
}

// Set initial volume
audioPlayer.volume = 0.5;
volumeBarFill.style.width = '50%';

// Start
init();
