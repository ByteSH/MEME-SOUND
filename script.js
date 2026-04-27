const sounds = [
    { name: 'Dog Laugh', file: 'SOUND/Dog Laugh.mp3' },
    { name: 'Fahhh', file: 'SOUND/Fahhh.mp3' },
    { name: 'Gop Gop', file: 'SOUND/Gop Gop.mp3' },
    { name: 'Mario Fall', file: 'SOUND/Mario Fall.mp3' },
    { name: 'Shocked', file: 'SOUND/Shocked.mp3' },
    { name: 'Spiderman', file: 'SOUND/spiderman.mp3' }
];

const soundboard = document.getElementById('soundboard');

// Minimalist Black SVG Icons
const playIcon = `<svg class="icon play-icon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`;
const pauseIcon = `<svg class="icon pause-icon" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
const loopIcon = `<svg class="icon loop-icon" viewBox="0 0 24 24"><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/></svg>`;

// Load all sounds
sounds.forEach(soundObj => createSoundButton(soundObj));

function createSoundButton(soundObj) {
    const btn = document.createElement('button');
    btn.classList.add('sound-btn');
    
    btn.innerHTML = `
        <div class="icon-container">${playIcon}</div>
        <span>${soundObj.name}</span>
    `;
    
    const audio = new Audio(soundObj.file);
    audio.preload = 'auto';
    
    let isPlaying = false;
    let isLooping = false;
    let holdTimeout = null;
    
    const iconContainer = btn.querySelector('.icon-container');

    const setPlayingUI = () => {
        btn.classList.add('playing');
        btn.classList.remove('looping');
        iconContainer.innerHTML = pauseIcon;
    };

    const setPausedUI = () => {
        btn.classList.remove('playing');
        btn.classList.remove('looping');
        iconContainer.innerHTML = playIcon;
    };

    const setLoopingUI = () => {
        btn.classList.remove('playing');
        btn.classList.add('looping');
        iconContainer.innerHTML = loopIcon;
    };

    const togglePlay = () => {
        if (!isPlaying) {
            audio.currentTime = 0;
            audio.loop = false;
            audio.play().catch(e => console.error("Audio play failed:", e));
            isPlaying = true;
            isLooping = false;
            setPlayingUI();
        } else {
            audio.pause();
            isPlaying = false;
            isLooping = false;
            setPausedUI();
        }
    };

    audio.addEventListener('ended', () => {
        if (!isLooping) {
            isPlaying = false;
            setPausedUI();
        }
    });

    btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        holdTimeout = setTimeout(() => {
            isLooping = true;
            isPlaying = true;
            audio.currentTime = 0;
            audio.loop = true;
            audio.play().catch(err => console.error("Loop play failed:", err));
            setLoopingUI();
        }, 300);
    });

    const handlePointerUp = (e) => {
        if (holdTimeout) {
            clearTimeout(holdTimeout);
            holdTimeout = null;
        }
        if (isLooping) {
            audio.pause();
            audio.currentTime = 0;
            audio.loop = false;
            isLooping = false;
            isPlaying = false;
            setPausedUI();
        } else {
            togglePlay();
        }
    };

    btn.addEventListener('pointerup', handlePointerUp);
    btn.addEventListener('pointerleave', (e) => {
        if (holdTimeout) {
            clearTimeout(holdTimeout);
            holdTimeout = null;
        }
        if (isLooping) handlePointerUp(e);
    });
    
    btn.addEventListener('contextmenu', (e) => e.preventDefault());

    soundboard.appendChild(btn);
}
