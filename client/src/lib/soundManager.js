// High-Fidelity Web Audio API Sound System & Authentic Cat Meow Audio

let audioCtx = null;
let isMuted = false;
let catAudio = null;

try {
  const savedMute = localStorage.getItem("portfolio_sound_muted");
  if (savedMute !== null) {
    isMuted = savedMute === "true";
  }
} catch {
  // Fallback if localStorage is restricted
}

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export function isSoundMuted() {
  return isMuted;
}

export function setSoundMuted(muted) {
  isMuted = muted;
  try {
    localStorage.setItem("portfolio_sound_muted", String(muted));
  } catch {}
}

export function toggleSoundMute() {
  const nextState = !isMuted;
  setSoundMuted(nextState);
  if (!nextState) {
    playSound("toggle");
  }
  return nextState;
}

// Authentic Cat Meow Audio Player
function playAuthenticMeow() {
  if (isMuted || typeof window === "undefined") return;

  try {
    if (!catAudio) {
      catAudio = new Audio("/meow.mp3");
    }
    catAudio.currentTime = 0;
    catAudio.volume = 0.45;
    const playPromise = catAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        playSynthMeow();
      });
    }
  } catch (e) {
    playSynthMeow();
  }
}

// Fallback Synthesized Feline Vocal
function playSynthMeow() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const vibrato = ctx.createOscillator();
  const vibratoGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  vibrato.frequency.setValueAtTime(6.2, now);
  vibratoGain.gain.setValueAtTime(24, now);
  vibrato.connect(osc1.frequency);
  vibrato.connect(osc2.frequency);

  osc1.type = "sawtooth";
  osc2.type = "sine";

  osc1.frequency.setValueAtTime(520, now);
  osc1.frequency.exponentialRampToValueAtTime(920, now + 0.15);
  osc1.frequency.exponentialRampToValueAtTime(420, now + 0.48);

  osc2.frequency.setValueAtTime(520, now);
  osc2.frequency.exponentialRampToValueAtTime(920, now + 0.15);
  osc2.frequency.exponentialRampToValueAtTime(420, now + 0.48);

  filter.type = "bandpass";
  filter.Q.setValueAtTime(3.8, now);
  filter.frequency.setValueAtTime(1000, now);
  filter.frequency.exponentialRampToValueAtTime(2400, now + 0.15);
  filter.frequency.exponentialRampToValueAtTime(700, now + 0.48);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  vibrato.start(now);
  osc1.start(now);
  osc2.start(now);

  vibrato.stop(now + 0.48);
  osc1.stop(now + 0.48);
  osc2.stop(now + 0.48);
}

/**
 * Play high-fidelity UI sounds & cat meow
 */
export function playSound(type = "click") {
  if (isMuted || typeof window === "undefined") return;

  if (type === "meow") {
    playAuthenticMeow();
    return;
  }

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (type) {
      case "click": {
        // Authentic Mechanical Mouse Click
        const bufferSize = Math.floor(ctx.sampleRate * 0.02); // 20ms of noise
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1; // White noise
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        // Bandpass filter to shape the noise into a switch snap
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = "bandpass";
        noiseFilter.frequency.value = 4500;
        noiseFilter.Q.value = 1.5;

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.5, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

        // Add a tiny sine tick for the mechanical plastic "snap"
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(3000, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.015);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(0.3, now);
        oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(ctx.destination);

        osc.connect(oscGain);
        oscGain.connect(ctx.destination);

        noise.start(now);
        noise.stop(now + 0.02);
        osc.start(now);
        osc.stop(now + 0.02);
        break;
      }

      case "link": {
        // Futuristic 3-note melodic shimmer pop for links
        const freqs = [587.33, 880, 1174.66]; // D5, A5, D6
        freqs.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const startTime = now + i * 0.025;

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, startTime);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.15, startTime + 0.06);

          gain.gain.setValueAtTime(0.15, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.07);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(startTime);
          osc.stop(startTime + 0.07);
        });
        break;
      }

      case "card": {
        // Solid haptic thud & glass ping for cards
        const subOsc = ctx.createOscillator();
        const topOsc = ctx.createOscillator();
        const gain = ctx.createGain();

        subOsc.type = "sine";
        subOsc.frequency.setValueAtTime(180, now);
        subOsc.frequency.exponentialRampToValueAtTime(45, now + 0.08);

        topOsc.type = "triangle";
        topOsc.frequency.setValueAtTime(950, now);
        topOsc.frequency.exponentialRampToValueAtTime(320, now + 0.06);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        subOsc.connect(gain);
        topOsc.connect(gain);
        gain.connect(ctx.destination);

        subOsc.start(now);
        topOsc.start(now);
        subOsc.stop(now + 0.08);
        topOsc.stop(now + 0.08);
        break;
      }

      case "toggle": {
        // Sci-fi power glide for mode toggles
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(350, now);
        osc1.frequency.exponentialRampToValueAtTime(1050, now + 0.07);

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(700, now);
        osc2.frequency.exponentialRampToValueAtTime(1400, now + 0.07);

        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.08);
        osc2.stop(now + 0.08);
        break;
      }

      case "success": {
        // 4-note major chord synth sweep (C5 -> E5 -> G5 -> C6)
        const chord = [523.25, 659.25, 783.99, 1046.5];
        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const noteStart = now + idx * 0.06;

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, noteStart);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.02, noteStart + 0.25);

          gain.gain.setValueAtTime(0.15, noteStart);
          gain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.28);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(noteStart);
          osc.stop(noteStart + 0.28);
        });
        break;
      }

      default:
        break;
    }
  } catch (e) {
    // Audio Context fail silent fallback
  }
}

// Global auto-listener setup
export function setupInteractionSounds() {
  if (typeof window === "undefined") return () => {};

  let lastMeowTime = 0;
  let isHoveringCat = false;

  const handleGlobalMouseMove = (e) => {
    const onekoEl = document.getElementById("oneko");
    if (!onekoEl) return;

    const rect = onekoEl.getBoundingClientRect();
    const catX = rect.left + rect.width / 2;
    const catY = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - catX, e.clientY - catY);

    const isNearCat = (
      dist <= 48 ||
      e.target === onekoEl ||
      onekoEl.contains(e.target) ||
      (e.target.id && String(e.target.id).includes("oneko"))
    );

    if (isNearCat) {
      if (!isHoveringCat) {
        isHoveringCat = true;
        const now = Date.now();
        if (now - lastMeowTime > 2000) { // Throttle meows to max once every 2 seconds
          playSound("meow");
          lastMeowTime = now;
        }
      }
    } else {
      isHoveringCat = false;
    }
  };

  const handleGlobalClick = (e) => {
    // Find closest interactive element
    const target = e.target.closest(
      'a, button, [role="button"], input[type="submit"], input[type="button"], .card, [data-sound]'
    );
    if (!target) return;

    const customSound = target.getAttribute("data-sound");
    if (customSound === "none") return;

    if (customSound) {
      playSound(customSound);
      return;
    }

    if (
      target.tagName === "BUTTON" ||
      target.getAttribute("role") === "button" ||
      target.type === "submit" ||
      target.type === "button" ||
      target.closest("nav") ||
      target.closest("header")
    ) {
      playSound("click");
    } else if (
      target.classList.contains("card") ||
      target.closest(".card") ||
      target.getAttribute("data-card") !== null ||
      target.classList.contains("bento-card") ||
      target.closest("[data-card]")
    ) {
      playSound("card");
    } else if (target.tagName === "A" || target.getAttribute("role") === "link") {
      playSound("link");
    } else {
      playSound("click");
    }
  };

  // Attach listeners
  window.addEventListener("click", handleGlobalClick, { capture: true, passive: true });
  window.addEventListener("mousemove", handleGlobalMouseMove, { passive: true });

  return () => {
    window.removeEventListener("click", handleGlobalClick, { capture: true });
    window.removeEventListener("mousemove", handleGlobalMouseMove);
  };
}
