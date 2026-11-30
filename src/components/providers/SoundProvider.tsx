"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { soundEngine, type SoundState } from "@/lib/soundEngine";

interface SoundContextValue extends SoundState {
  enterWithSound: () => void;
  enterSilently: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  setRealm: (realmIndex: number) => void;
  playPortalWhoosh: (dir?: number) => void;
  playPinPluck: (index?: number) => void;
  playSliderTick: (normalizedValue?: number) => void;
  playCopyChime: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SoundState>(() => soundEngine.getState());

  useEffect(() => {
    return soundEngine.subscribe(setState);
  }, []);

  const enterWithSound = useCallback(() => soundEngine.enterWithSound(), []);
  const enterSilently = useCallback(() => soundEngine.enterSilently(), []);
  const toggleMute = useCallback(() => soundEngine.toggleMute(), []);
  const setVolume = useCallback((v: number) => soundEngine.setVolume(v), []);
  const setRealm = useCallback((idx: number) => soundEngine.setRealm(idx), []);
  const playPortalWhoosh = useCallback((dir?: number) => soundEngine.playPortalWhoosh(dir), []);
  const playPinPluck = useCallback((idx?: number) => soundEngine.playPinPluck(idx), []);
  const playSliderTick = useCallback((v?: number) => soundEngine.playSliderTick(v), []);
  const playCopyChime = useCallback(() => soundEngine.playCopyChime(), []);

  return (
    <SoundContext.Provider
      value={{
        ...state,
        enterWithSound,
        enterSilently,
        toggleMute,
        setVolume,
        setRealm,
        playPortalWhoosh,
        playPinPluck,
        playSliderTick,
        playCopyChime,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error("useSound must be used inside SoundProvider");
  }
  return ctx;
}
