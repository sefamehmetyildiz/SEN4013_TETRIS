export class SoundManager {
  constructor() {
    this.enabled = true;
    this.sounds = {};
    this.music = null;
    this.musicVolume = 0.3;
    this.sfxVolume = 0.5;
    
    this.loadSounds();
  }

  loadSounds() {
    const soundFiles = {
      move: this.createTone(220, 0.1, 'square'),
      rotate: this.createTone(330, 0.1, 'triangle'),
      drop: this.createTone(110, 0.2, 'sawtooth'),
      line: this.createTone(440, 0.3, 'sine'),
      tetris: this.createChord([523, 659, 784, 1047], 0.5),
      gameOver: this.createTone(65, 1.0, 'sawtooth')
    };
    
    Object.entries(soundFiles).forEach(([name, audioData]) => {
      this.sounds[name] = this.createAudioFromData(audioData);
    });
  }

  createTone(frequency, duration, waveType = 'sine') {
    const sampleRate = 44100;
    const samples = Math.floor(sampleRate * duration);
    const buffer = new ArrayBuffer(44 + samples * 2);
    const view = new DataView(buffer);
    
    this.writeWAVHeader(view, sampleRate, samples);
    
    for (let i = 0; i < samples; i++) {
      const time = i / sampleRate;
      let sample = 0;
      
      switch (waveType) {
        case 'sine':
          sample = Math.sin(2 * Math.PI * frequency * time);
          break;
        case 'square':
          sample = Math.sin(2 * Math.PI * frequency * time) > 0 ? 1 : -1;
          break;
        case 'triangle':
          sample = (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * frequency * time));
          break;
        case 'sawtooth':
          sample = 2 * (frequency * time - Math.floor(frequency * time + 0.5));
          break;
      }
      
      const envelope = Math.exp(-time * 3);
      sample *= envelope * 0.3;
      
      const intSample = Math.max(-32767, Math.min(32767, Math.floor(sample * 32767)));
      view.setInt16(44 + i * 2, intSample, true);
    }
    
    return buffer;
  }

  createChord(frequencies, duration) {
    const sampleRate = 44100;
    const samples = Math.floor(sampleRate * duration);
    const buffer = new ArrayBuffer(44 + samples * 2);
    const view = new DataView(buffer);
    
    this.writeWAVHeader(view, sampleRate, samples);
    
    for (let i = 0; i < samples; i++) {
      const time = i / sampleRate;
      let sample = 0;
      
      frequencies.forEach(freq => {
        sample += Math.sin(2 * Math.PI * freq * time) / frequencies.length;
      });
      
      const envelope = Math.exp(-time * 2);
      sample *= envelope * 0.4;
      
      const intSample = Math.max(-32767, Math.min(32767, Math.floor(sample * 32767)));
      view.setInt16(44 + i * 2, intSample, true);
    }
    
    return buffer;
  }

  writeWAVHeader(view, sampleRate, samples) {
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + samples * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, samples * 2, true);
  }

  createAudioFromData(buffer) {
    const blob = new Blob([buffer], { type: 'audio/wav' });
    const audio = new Audio(URL.createObjectURL(blob));
    audio.volume = this.sfxVolume;
    return audio;
  }

  play(soundName) {
    if (!this.enabled || !this.sounds[soundName]) return;
    
    try {
      const sound = this.sounds[soundName].cloneNode();
      sound.volume = this.sfxVolume;
      sound.play().catch(() => {});
    } catch (error) {
      console.warn('Could not play sound:', soundName);
    }
  }

  playMove() {
    this.play('move');
  }

  playRotate() {
    this.play('rotate');
  }

  playDrop() {
    this.play('drop');
  }

  playLine(lineCount) {
    if (lineCount === 4) {
      this.play('tetris');
    } else {
      this.play('line');
    }
  }

  playGameOver() {
    this.play('gameOver');
  }

  startMusic() {
    if (!this.enabled || this.music) return;
    
    try {
      this.music = this.createBackgroundMusic();
      this.music.loop = true;
      this.music.volume = this.musicVolume;
      this.music.play().catch(() => {});
    } catch (error) {
      console.warn('Could not start background music');
    }
  }

  stopMusic() {
    if (this.music) {
      this.music.pause();
      this.music = null;
    }
  }

  createBackgroundMusic() {
    const melody = [262, 294, 330, 349, 392, 440, 494, 523];
    const duration = 0.5;
    const totalDuration = melody.length * duration;
    
    const sampleRate = 44100;
    const samples = Math.floor(sampleRate * totalDuration);
    const buffer = new ArrayBuffer(44 + samples * 2);
    const view = new DataView(buffer);
    
    this.writeWAVHeader(view, sampleRate, samples);
    
    for (let i = 0; i < samples; i++) {
      const time = i / sampleRate;
      const noteIndex = Math.floor(time / duration);
      const noteTime = (time % duration) / duration;
      const frequency = melody[noteIndex % melody.length];
      
      let sample = Math.sin(2 * Math.PI * frequency * time) * 0.1;
      sample += Math.sin(2 * Math.PI * frequency * 2 * time) * 0.05;
      
      const envelope = noteTime < 0.1 ? noteTime * 10 : 
                      noteTime > 0.9 ? (1 - noteTime) * 10 : 1;
      sample *= envelope;
      
      const intSample = Math.max(-32767, Math.min(32767, Math.floor(sample * 32767)));
      view.setInt16(44 + i * 2, intSample, true);
    }
    
    const blob = new Blob([buffer], { type: 'audio/wav' });
    return new Audio(URL.createObjectURL(blob));
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) {
      this.stopMusic();
    }
  }

  setSFXVolume(volume) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
  }

  setMusicVolume(volume) {
    this.musicVolume = Math.max(0, Math.min(1, volume));
    if (this.music) {
      this.music.volume = this.musicVolume;
    }
  }

  isEnabled() {
    return this.enabled;
  }
}