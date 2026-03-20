const screen = document.getElementById("bootText");
const container = document.querySelector(".computer-screen");
const terminalBody = document.querySelector(".window-body");
const terminal = document.getElementById("mainTerminal");
const player = document.getElementById("musicPlayer");

const starLine = document.createElement("div");
starLine.className = "star-line";
container.appendChild(starLine);

let systemState = "IDLE";
let playbackHistory = []; 
let favoriteTracks = []; 
let myMixTracks = [];    
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// --- КОНФІГУРАЦІЯ ФАЙЛІВ ---
// Просто впиши назву файлу .mp3. Назва картинки має бути такою ж, але .jpg
const fileNames = {
    'PHONK': [
        'g3ox_em - GigaChad Theme.mp3',
        'KORDHELL - Murder in My Mind.mp3',
        'ZXKAI - NO BATIDAO.mp3',
        'UMBRELLA - CARAMEL JESTER.mp3'
    ],
    'LO-FI': [
        'Midnight Dricat - Shadows of Tokyo.mp3',
        'Lofi Girl - Rainy Night.mp3'
    ],
    'SYNTHWAVE': [
        'Home - Resonance.mp3'
    ]
};

const musicData = {};

for (const genre in fileNames) {
    musicData[genre] = fileNames[genre].map(fileName => {
        const nameWithoutExt = fileName.replace('.mp3', ''); // Отримуємо назву без .mp3
        const parts = nameWithoutExt.split(' - ');
        
        const author = parts.length > 1 ? parts[0].trim() : "Unknown Artist";
        const name = parts.length > 1 ? parts[1].trim() : parts[0].trim();

        // АВТОМАТИЧНИЙ ШЛЯХ ДО ФОТО:
        // Шукає в assets/music/ЖАНР/назва_пісні.jpg
        const coverPath = `assets/music/${genre}/${nameWithoutExt}.jpg`;

        return { 
            name, 
            author, 
            file: fileName, 
            cover: coverPath, // Тепер тут повний шлях до фото
            genre 
        };
    });
}

const audio = new Audio();
let currentGenre = 'LO-FI';
let currentTrackIndex = 0;
let currentTab = 'genres';

// --- ЛОГІКА ТЕРМІНАЛУ ---
function scrollToBottom() {
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

window.addEventListener("load", async () => {
    systemState = "BOOTING";
    await runBootSequence();
    
    systemState = "REBOOTING";
    await runRebootSequence();
    
    systemState = "TRANSITION";
    await startMusicApp();
});

async function runBootSequence() {
    const initialCursor = screen.querySelector(".cursor");
    if (initialCursor) initialCursor.remove();
    const logArea = document.createElement("div");
    logArea.style.marginTop = "15px";
    screen.appendChild(logArea);

    const logs = ["INITIALIZING...", "CHECKING CORE...", "SYSTEM FAILURE!", "VOLTAGE_DROP_0x004"];
    for (let log of logs) {
        let div = document.createElement("div");
        div.textContent = "> " + log;
        logArea.appendChild(div);
        scrollToBottom();
        await sleep(300);
    }
    for (let i = 0; i < 35; i++) {
        let div = document.createElement("div");
        div.textContent = "ERR_FATAL: " + Math.random().toString(16).slice(2, 10).toUpperCase();
        logArea.appendChild(div);
        scrollToBottom();
        await sleep(15);
    }
    await sleep(500);
    await triggerStarEffect("OFF");
}

async function triggerStarEffect(type) {
    starLine.style.opacity = "1";
    if (type === "OFF") {
        container.classList.add("shutdown-process");
        terminal.classList.add("terminal-hidden"); 
        
        starLine.style.transition = "width 0.3s ease, height 0.3s 0.3s ease";
        starLine.style.width = "100%";
        await sleep(300);
        starLine.style.width = "2px";
        starLine.style.height = "2px";
        await sleep(400);
        screen.innerHTML = "";
        systemState = "CRASHED";
    } else {
        container.classList.remove("shutdown-process");
        terminal.classList.remove("terminal-hidden"); 
        
        container.classList.add("startup-process");
        starLine.style.width = "2px";
        starLine.style.height = "2px";
        await sleep(100);
        starLine.style.width = "100%";
        starLine.style.height = "2px";
        await sleep(300);
        starLine.style.opacity = "0";
        starLine.style.width = "0%";
    }
}

async function runRebootSequence() {
    await triggerStarEffect("ON");
    await sleep(400);
    container.classList.remove("startup-process");
    screen.innerHTML = "<div style='opacity: 0.6;'>ID tslmduan-screeay</div><hr style='border: 0.5px solid var(--main-color); opacity: 0.5;'>";
    
    let recoveryDiv = document.createElement("div");
    recoveryDiv.textContent = "> ВІДНОВЛЕННЯ СИСТЕМИ...";
    screen.appendChild(recoveryDiv);
    await sleep(800);

    let levelDiv = document.createElement("div");
    levelDiv.style.display = "inline-block";
    levelDiv.textContent = "> Підтвердження рівня доступу";
    screen.appendChild(levelDiv);
    for (let i = 0; i < 3; i++) {
        await sleep(500);
        levelDiv.textContent += ".";
    }
    
    await sleep(500);
    let accessDiv = document.createElement("div");
    accessDiv.textContent = "> Вхід дозволено.";
    screen.appendChild(accessDiv);
    scrollToBottom();
    await sleep(700);

    const welcomeBlock = document.createElement("div");
    welcomeBlock.className = "final-welcome";
    welcomeBlock.innerHTML = `
        <div>Вітаємо Вас у музикальній системі Shelter of Music</div>
        <div style="font-size: 35px; margin-top: 15px;">[^_^]</div>
    `;
    screen.appendChild(welcomeBlock);
    scrollToBottom();
    systemState = "FINISHED";
    await sleep(1500);
}

// --- ПЕРЕХІД ТА ВКЛАДКИ ---

async function startMusicApp() {
    terminal.style.animation = "star-mask-close 0.8s forwards";
    await sleep(800);
    terminal.classList.add("hidden-complete"); 
    container.classList.add("bg-room");
    player.style.display = "flex";
    await triggerStarEffect("ON");
    switchTab('genres');
}

function switchTab(tabName) {
    currentTab = tabName;
    const navButtons = document.querySelectorAll('.nav-btn');
    const bottomBar = document.getElementById('bottom-bar');
    const genreSelectors = document.getElementById('genre-selectors');
    const playlistSelectors = document.getElementById('playlist-selectors');

    navButtons.forEach((btn, idx) => {
        btn.classList.remove('active');
        if (tabName === 'genres' && idx === 0) btn.classList.add('active');
        if (tabName === 'library' && idx === 1) btn.classList.add('active');
        if (tabName === 'history' && idx === 2) btn.classList.add('active');
    });

    if (tabName === 'genres') {
        bottomBar.style.display = 'block';
        genreSelectors.style.display = 'flex';
        playlistSelectors.style.display = 'none';
        renderPlaylist(currentGenre);
    } else if (tabName === 'library') {
        bottomBar.style.display = 'block';
        genreSelectors.style.display = 'none';
        playlistSelectors.style.display = 'flex';
        loadPlaylist('Улюблене');
    } else if (tabName === 'history') {
        bottomBar.style.display = 'none';
        renderHistory();
    }
}

// --- КЕРУВАННЯ МУЗИКОЮ ---

const progressBar = document.querySelector(".progress-bar");
const progressFill = document.querySelector(".progress-fill");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");

function renderPlaylist(genre) {
    const list = document.getElementById("trackList");
    list.innerHTML = "";
    if (!musicData[genre]) return;

    musicData[genre].forEach((track, index) => {
        const item = document.createElement("div");
        item.className = `track-item ${index === currentTrackIndex && currentGenre === genre ? 'active' : ''}`;
        
        const duration = (index === currentTrackIndex && currentGenre === genre && audio.duration) 
            ? formatTime(audio.duration) : "...";

        item.innerHTML = `
            <div class="track-art-mini" style="background-image: url('assets/covers/${track.cover}')"></div>
            <div style="flex:2">${track.name}</div>
            <div style="flex:2; opacity:0.6">${track.author}</div>
            <div style="width:50px; text-align:right">${duration}</div>
        `;
        item.onclick = () => {
            currentGenre = genre;
            selectTrack(index);
        };
        list.appendChild(item);
    });
}

function renderHistory() {
    const list = document.getElementById("trackList");
    list.innerHTML = "";
    if (playbackHistory.length === 0) {
        list.innerHTML = `<div class="track-item" style="opacity:0.5; justify-content:center;">Історія порожня...</div>`;
        return;
    }
    
    [...new Set(playbackHistory)].reverse().forEach((track) => {
        const item = document.createElement("div");
        item.className = "track-item";
        item.innerHTML = `
            <div class="track-art-mini" style="background-image: url('${track.cover}')')"></div>
            <div style="flex:2">${track.name}</div>
            <div style="flex:2; opacity:0.6">${track.author}</div>
            <div style="width:50px; text-align:right">✔</div>
        `;
        list.appendChild(item);
    });
}

// --- ЛОГІКА ЗІРКИ ТА ЗБЕРЕЖЕННЯ ---

function toggleFavorite(event) {
    if (event) event.stopPropagation(); 
    const track = musicData[currentGenre][currentTrackIndex]; 
    const starBtn = document.getElementById("starBtnFrame");
    
    const trackIndex = favoriteTracks.findIndex(t => t.file === track.file);

    if (trackIndex === -1) {
        favoriteTracks.push(track);
        starBtn.classList.add("star-active");
    } else {
        favoriteTracks.splice(trackIndex, 1);
        starBtn.classList.remove("star-active");
    }
    if (currentTab === 'library') loadPlaylist('Улюблене');
}

function saveToMyMix(event) {
    if (event) event.stopPropagation();
    const track = musicData[currentGenre][currentTrackIndex]; 
    const saveBtn = document.getElementById("saveBtnFrame");
    
    const trackIndex = myMixTracks.findIndex(t => t.file === track.file);

    if (trackIndex === -1) {
        myMixTracks.push(track);
        saveBtn.classList.add("active");
    } else {
        myMixTracks.splice(trackIndex, 1);
        saveBtn.classList.remove("active");
    }
    
    if (currentTab === 'library') {
        const activeBtn = document.querySelector('#playlist-selectors .genre-btn.active');
        if (activeBtn && activeBtn.innerText.trim() === 'Мій мікс') {
            loadPlaylist('Мій мікс');
        }
    }
}

function selectTrack(index) {
    currentTrackIndex = index;
    const track = musicData[currentGenre][currentTrackIndex];
    
    audio.src = `assets/music/${currentGenre}/${track.file}`;
    
    // Додаємо в історію (уникаємо дублів підряд)
    if (playbackHistory[playbackHistory.length - 1] !== track) {
        playbackHistory.push(track);
    }

    // Оновлюємо інтерфейс
    document.getElementById("nowPlayingTitle").innerText = track.name;
    document.getElementById("nowPlayingAuthor").innerText = track.author;
    document.getElementById("artBox").style.backgroundImage = `url('${track.cover}')`;
    
    const miniTitle = document.getElementById("miniPlayingTitle");
    const miniAuthor = document.getElementById("miniPlayingAuthor");
    const miniArt = document.getElementById("miniArt");

    if(miniTitle) miniTitle.innerText = track.name;
    if(miniAuthor) miniAuthor.innerText = track.author;
    if(miniArt) miniArt.style.backgroundImage = `url('${track.cover}')`;
    
    updateStarUI(track);
    updateSaveUI(track); 

    togglePlay(true);
}

function updateStarUI(track) {
    const starBtn = document.getElementById("starBtnFrame");
    if (favoriteTracks.some(t => t.file === track.file)) {
        starBtn.classList.add("star-active");
    } else {
        starBtn.classList.remove("star-active");
    }
}

function updateSaveUI(track) {
    const saveBtn = document.getElementById("saveBtnFrame");
    if (myMixTracks.some(t => t.file === track.file)) {
        saveBtn.classList.add("active");
    } else {
        saveBtn.classList.remove("active");
    }
}

function togglePlay(forcePlay = false) {
    const btn = document.querySelector(".main-play"); 
    const miniBtn = document.querySelector(".mini-play-btn"); 
    
    if (audio.paused || forcePlay) {
        audio.play().catch(() => console.log("Чекаю взаємодії"));
        if(btn) btn.innerText = "⑊⑊";
        if(miniBtn) miniBtn.innerText = "⑊⑊";
    } else {
        audio.pause();
        if(btn) btn.innerText = "▶";
        if(miniBtn) miniBtn.innerText = "▶";
    }
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % musicData[currentGenre].length;
    selectTrack(currentTrackIndex);
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + musicData[currentGenre].length) % musicData[currentGenre].length;
    selectTrack(currentTrackIndex);
}

function changeGenre(genre) {
    currentGenre = genre;
    currentTrackIndex = 0;
    document.querySelectorAll('#genre-selectors .genre-btn').forEach(b => 
        b.classList.toggle('active', b.innerText.trim() === genre)
    );
    renderPlaylist(genre);
}

function loadPlaylist(name) {
    const list = document.getElementById("trackList");
    document.querySelectorAll('#playlist-selectors .genre-btn').forEach(b => {
        b.classList.toggle('active', b.innerText.trim() === name);
    });
    
    list.innerHTML = "";
    let tracksToDisplay = (name === 'Улюблене') ? favoriteTracks : myMixTracks;

    if (tracksToDisplay.length === 0) {
        list.innerHTML = `<div class="track-item" style="opacity:0.5; justify-content:center;">Список порожній...</div>`;
        return;
    }

    tracksToDisplay.forEach((track) => {
        const item = document.createElement("div");
        item.className = "track-item";
        item.innerHTML = `
            <div class="track-art-mini" style="background-image: url('${track.cover}')"></div>
            <div style="flex:2">${track.name}</div>
            <div style="flex:2; opacity:0.6">${track.author}</div>
            <div style="width:50px; text-align:right">▶</div>
        `;
        item.onclick = () => {
            currentGenre = track.genre; 
            const realIndex = musicData[currentGenre].findIndex(t => t.file === track.file);
            selectTrack(realIndex);
        };
        list.appendChild(item);
    });
}

// Події Audio
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progressFill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
        currentTimeEl.innerText = formatTime(audio.currentTime);
    }
});

audio.addEventListener("loadedmetadata", () => {
    totalTimeEl.innerText = formatTime(audio.duration);
    if (currentTab === 'genres') renderPlaylist(currentGenre);
});

audio.addEventListener("ended", nextTrack);

function formatTime(s) {
    let m = Math.floor(s / 60);
    s = Math.floor(s % 60);
    return m + ":" + (s < 10 ? "0" + s : s);
}

if (progressBar) {
    progressBar.onclick = (e) => {
        const w = progressBar.clientWidth;
        if (audio.duration) audio.currentTime = (e.offsetX / w) * audio.duration;
    };
}

// Мобільна логіка
const playerPanel = document.querySelector('.player-panel');
let touchStartY = 0;

playerPanel.addEventListener('touchstart', e => { touchStartY = e.changedTouches[0].screenY; }, false);
playerPanel.addEventListener('touchend', e => {
    const swipeDistance = touchStartY - e.changedTouches[0].screenY;
    if (swipeDistance > 50) playerPanel.classList.add('expanded');
    if (swipeDistance < -50) playerPanel.classList.remove('expanded');
}, false);

playerPanel.addEventListener('click', function(e) {
    if (window.innerWidth <= 850) {
        if (!e.target.closest('button') && !e.target.closest('.ctrl-node') && 
            !e.target.closest('.action-btn-frame') && !e.target.closest('.progress-bar')) {
            this.classList.toggle('expanded');
        }
    }
});