import { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function AudioSystem() {
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const noiseNodeRef = useRef<AudioBufferSourceNode | null>(null);

  // Create ambient sound using Web Audio API
  const createAmbientSound = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    
    // Create master gain
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.03; // Very low volume
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;
    
    // Forest ambience - low frequency drone
    const droneOsc = ctx.createOscillator();
    droneOsc.type = 'sine';
    droneOsc.frequency.value = 60;
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.3;
    droneOsc.connect(droneGain);
    droneGain.connect(masterGain);
    droneOsc.start();
    oscillatorsRef.current.push(droneOsc);
    
    // Higher harmonic
    const harmonicOsc = ctx.createOscillator();
    harmonicOsc.type = 'triangle';
    harmonicOsc.frequency.value = 120;
    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = 0.1;
    harmonicOsc.connect(harmonicGain);
    harmonicGain.connect(masterGain);
    harmonicOsc.start();
    oscillatorsRef.current.push(harmonicOsc);
    
    // Create river sound using noise
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.1;
    }
    
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    
    // Filter the noise for water-like sound
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.2;
    
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noise.start();
    noiseNodeRef.current = noise;
    
    // Occasional "chirp" sounds for atmosphere
    const createChirp = () => {
      if (isMuted || !audioContextRef.current) return;
      
      const chirpOsc = audioContextRef.current.createOscillator();
      chirpOsc.type = 'sine';
      chirpOsc.frequency.setValueAtTime(2000, audioContextRef.current.currentTime);
      chirpOsc.frequency.exponentialRampToValueAtTime(100, audioContextRef.current.currentTime + 0.1);
      
      const chirpGain = audioContextRef.current.createGain();
      chirpGain.gain.setValueAtTime(0.02, audioContextRef.current.currentTime);
      chirpGain.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 0.1);
      
      chirpOsc.connect(chirpGain);
      chirpGain.connect(masterGain);
      chirpOsc.start();
      chirpOsc.stop(audioContextRef.current.currentTime + 0.1);
    };
    
    // Random chirps
    const chirpInterval = setInterval(() => {
      if (Math.random() < 0.3) createChirp();
    }, 5000);
    
    return () => {
      clearInterval(chirpInterval);
    };
  }, [isMuted]);

  const stopAmbientSound = useCallback(() => {
    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop();
      } catch {
        // Ignore errors from already stopped oscillators
      }
    });
    oscillatorsRef.current = [];
    
    if (noiseNodeRef.current) {
      try {
        noiseNodeRef.current.stop();
      } catch {
        // Ignore errors
      }
      noiseNodeRef.current = null;
    }
    
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      setIsMuted(false);
      createAmbientSound();
    } else {
      const newMuted = !isMuted;
      setIsMuted(newMuted);
      
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(
          newMuted ? 0 : 0.03,
          audioContextRef.current?.currentTime || 0,
          0.1
        );
      }
    }
  }, [hasInteracted, isMuted, createAmbientSound]);

  // Handle first user interaction
  useEffect(() => {
    const handleInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        setIsMuted(false);
        createAmbientSound();
      }
    };

    window.addEventListener('click', handleInteraction, { once: true });
    window.addEventListener('keydown', handleInteraction, { once: true });
    window.addEventListener('scroll', handleInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
      stopAmbientSound();
    };
  }, [hasInteracted, createAmbientSound, stopAmbientSound]);

  return (
    <button
      onClick={toggleMute}
      className="audio-toggle"
      aria-label={isMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
      title={isMuted ? 'Unmute' : 'Mute'}
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-white/60" />
      ) : (
        <Volume2 className="w-5 h-5 text-[#00ff88]" />
      )}
      
      {/* Status indicator */}
      {!hasInteracted && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-white/50">
          Click to enable sound
        </span>
      )}
    </button>
  );
}
