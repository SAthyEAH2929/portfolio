// Web Audio API Procedural Synthesizer for Realistic GTA Portfolio
class SoundSystem {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.currentStation = 0;
        this.stations = ["Los Santos Groove", "Vinewood Lo-Fi", "Classic 8-Bit Radio", "Radio OFF"];
        this.isPlayingBGM = false;
        this.bgmTimer = null;
        this.stepCounter = 0;
        this.engineOsc = null;
        this.engineGain = null;
        this.isEngineRunning = false;
        this.radioVolume = 0.22;
        this.sfxVolume = 0.35;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.stopBGM();
            this.stopEngineSound();
        } else {
            if (this.currentStation < 3) {
                this.startBGM();
            }
        }
        return this.isMuted;
    }

    nextRadioStation() {
        this.init();
        this.currentStation = (this.currentStation + 1) % this.stations.length;
        this.stopBGM();
        if (this.currentStation < 3 && !this.isMuted) {
            this.startBGM();
        }
        this.playRadioChangeSound();
        return this.stations[this.currentStation];
    }

    getStationName() {
        return this.stations[this.currentStation];
    }

    playRadioChangeSound() {
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
        gain.gain.setValueAtTime(this.sfxVolume * 0.35, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    startBGM() {
        if (this.isMuted) return;
        this.init();
        this.stopBGM();
        this.isPlayingBGM = true;
        this.stepCounter = 0;

        const bpm = this.currentStation === 0 ? 116 : (this.currentStation === 1 ? 82 : 130);
        const interval = (60 / bpm) * 1000 / 2; // 8th notes

        this.bgmTimer = setInterval(() => {
            if (!this.isPlayingBGM || this.isMuted) return;
            this.playBGMStep(this.stepCounter);
            this.stepCounter = (this.stepCounter + 1) % 32;
        }, interval);
    }

    stopBGM() {
        this.isPlayingBGM = false;
        if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
        }
    }

    playBGMStep(step) {
        if (!this.ctx || this.isMuted) return;
        const now = this.ctx.currentTime;

        if (this.currentStation === 0) {
            // Los Santos Groove (Classic GTA West Coast Synth Bass)
            const bassNotes = [110, 110, 130.81, 146.83, 110, 110, 164.81, 146.83];
            const bassFreq = bassNotes[Math.floor(step / 4) % bassNotes.length];

            if (step % 2 === 0) {
                const bassOsc = this.ctx.createOscillator();
                const bassGain = this.ctx.createGain();
                bassOsc.type = 'sawtooth';
                bassOsc.frequency.setValueAtTime(bassFreq / 2, now);
                bassGain.gain.setValueAtTime(this.radioVolume * 0.3, now);
                bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                bassOsc.connect(bassGain);
                bassGain.connect(this.ctx.destination);
                bassOsc.start(now);
                bassOsc.stop(now + 0.2);
            }

            // Lead Melody Chords
            const melody = [587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25];
            const note = melody[step % melody.length];
            const leadOsc = this.ctx.createOscillator();
            const leadGain = this.ctx.createGain();
            leadOsc.type = 'sine';
            leadOsc.frequency.setValueAtTime(note, now);
            leadGain.gain.setValueAtTime(this.radioVolume * 0.18, now);
            leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            leadOsc.connect(leadGain);
            leadGain.connect(this.ctx.destination);
            leadOsc.start(now);
            leadOsc.stop(now + 0.15);

            if (step % 4 === 0) this.playDrumKick(now, 0.16);
            if (step % 8 === 4) this.playDrumSnare(now, 0.1);

        } else if (this.currentStation === 1) {
            // Vinewood Lo-Fi (Warm Keys & Subtle Snare)
            const chords = [
                [261.63, 329.63, 392.00, 493.88],
                [220.00, 261.63, 329.63, 392.00],
                [174.61, 220.00, 261.63, 329.63],
                [196.00, 246.94, 293.66, 349.23]
            ];
            const chord = chords[Math.floor(step / 8) % chords.length];

            if (step % 8 === 0) {
                chord.forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(freq, now + i * 0.02);
                    gain.gain.setValueAtTime(this.radioVolume * 0.22, now + i * 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now + i * 0.02);
                    osc.stop(now + 1.25);
                });
            }
            if (step % 4 === 0) this.playDrumKick(now, 0.1);
            if (step % 8 === 4) this.playDrumSnare(now, 0.06);

        } else if (this.currentStation === 2) {
            // Classic 8-Bit Radio
            const chipNotes = [523.25, 659.25, 783.99, 1046.50, 880.00, 659.25, 783.99, 587.33];
            const note = chipNotes[step % chipNotes.length];
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(note, now);
            gain.gain.setValueAtTime(this.radioVolume * 0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.09);
            if (step % 4 === 0) this.playDrumKick(now, 0.12);
        }
    }

    playDrumKick(time, vol) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(130, time);
        osc.frequency.exponentialRampToValueAtTime(35, time + 0.12);
        gain.gain.setValueAtTime(vol * this.radioVolume, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(time);
        osc.stop(time + 0.12);
    }

    playDrumSnare(time, vol) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(200, time);
        osc.frequency.exponentialRampToValueAtTime(70, time + 0.08);
        gain.gain.setValueAtTime(vol * this.radioVolume, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(time);
        osc.stop(time + 0.08);
    }

    // SFX Methods
    playFootstep() {
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(90 + Math.random() * 20, now);
        gain.gain.setValueAtTime(this.sfxVolume * 0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
    }

    playInteract() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.06);
            gain.gain.setValueAtTime(this.sfxVolume * 0.28, now + i * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.15);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.06);
            osc.stop(now + i * 0.06 + 0.16);
        });
    }

    playMissionPassed() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const fanfare = [392.00, 523.25, 659.25, 783.99, 1046.50];
        fanfare.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.1);
            gain.gain.setValueAtTime(this.sfxVolume * 0.4, now + i * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + (i === fanfare.length - 1 ? 0.6 : 0.2));
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.1);
            osc.stop(now + i * 0.1 + (i === fanfare.length - 1 ? 0.65 : 0.22));
        });
    }

    playCarHorn() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        [440, 554.37].forEach(freq => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(this.sfxVolume * 0.22, now);
            gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.3);
        });
    }

    playDriftScreech() {
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(650 + Math.random() * 100, now);
        gain.gain.setValueAtTime(this.sfxVolume * 0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    startEngineSound() {
        if (this.isMuted || this.isEngineRunning || !this.ctx) return;
        try {
            this.engineOsc = this.ctx.createOscillator();
            this.engineGain = this.ctx.createGain();
            this.engineOsc.type = 'sawtooth';
            this.engineOsc.frequency.setValueAtTime(52, this.ctx.currentTime);
            this.engineGain.gain.setValueAtTime(0.04 * this.sfxVolume, this.ctx.currentTime);
            this.engineOsc.connect(this.engineGain);
            this.engineGain.connect(this.ctx.destination);
            this.engineOsc.start();
            this.isEngineRunning = true;
        } catch (e) {
            console.error("Engine sound err", e);
        }
    }

    updateEngineSound(speed, maxSpeed) {
        if (!this.isEngineRunning || !this.engineOsc || !this.ctx) return;
        const ratio = Math.min(Math.abs(speed) / maxSpeed, 1);
        const targetFreq = 48 + ratio * 130;
        this.engineOsc.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.05);
    }

    stopEngineSound() {
        if (this.isEngineRunning && this.engineOsc) {
            try {
                this.engineOsc.stop();
                this.engineOsc.disconnect();
            } catch (e) {}
            this.engineOsc = null;
            this.engineGain = null;
            this.isEngineRunning = false;
        }
    }
}

export const soundSystem = new SoundSystem();
