"use client";

import React, { useRef, useState } from "react";
import {
  ExternalLink,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

const VIDEO_SRC = "/videos/nlp-overview.mp4";
const NOTEBOOKLM_URL = "https://notebooklm.link.google/C7uf5jmS3Nqp";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function VideoOverviewPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [videoError, setVideoError] = useState(false);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setMuted(val === 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const t = parseFloat(e.target.value);
    setCurrentTime(t);
    if (videoRef.current) {
      videoRef.current.currentTime = t;
    }
  };

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (v?.requestFullscreen) {
      v.requestFullscreen();
    }
  };

  return (
    <section className="subtle-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Course Video Walkthrough
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-navy-950">
            NLP Course &amp; Syllabus Video Overview
          </h2>
        </div>
        <a
          href={NOTEBOOKLM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-navy-900 transition-colors"
        >
          Open on NotebookLM <ExternalLink className="w-3.5 h-3.5 text-teal-700" />
        </a>
      </div>

      {videoError ? (
        <div className="p-6 sm:p-8 bg-slate-50 text-center space-y-3">
          <p className="text-sm font-semibold text-navy-950">
            Video file not found at <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200">public/videos/nlp-overview.mp4</code>.
          </p>
          <p className="text-xs text-slate-600 max-w-xl mx-auto">
            Download the `.mp4` from NotebookLM and save it as <code className="font-mono">public/videos/nlp-overview.mp4</code> to enable the embedded player, or watch directly on NotebookLM below.
          </p>
          <a
            href={NOTEBOOKLM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold"
          >
            Watch Video on NotebookLM <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      ) : (
        <div className="bg-navy-950">
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster="/images/nlp-syllabus-overview.png"
            controls
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onError={() => setVideoError(true)}
            className="w-full max-h-[540px] mx-auto bg-black"
          />

          {/* Custom Accessible Control Bar */}
          <div className="px-4 py-3 bg-navy-900 text-white flex flex-wrap items-center gap-3 border-t border-navy-800">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-navy-950 font-bold text-xs transition-colors"
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? "Pause" : "Play"}
            </button>

            <div className="flex-1 min-w-[160px] flex items-center gap-2">
              <span className="font-mono text-[11px] text-sky-200 w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek video position"
                className="w-full accent-teal-400 cursor-pointer"
              />
              <span className="font-mono text-[11px] text-sky-200 w-10">
                {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                className="p-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200"
                aria-label={muted ? "Unmute" : "Mute"}
                title={muted ? "Unmute" : "Mute"}
              >
                {muted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-300" />
                ) : (
                  <Volume2 className="w-4 h-4 text-teal-300" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Volume"
                className="w-20 accent-teal-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-1">
              {[1, 1.25, 1.5, 2].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => handleSpeedChange(rate)}
                  className={`px-2 py-1 rounded text-[11px] font-mono font-semibold transition-colors ${
                    playbackRate === rate
                      ? "bg-teal-500 text-navy-950"
                      : "bg-navy-800 text-slate-200 hover:bg-navy-700"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              className="p-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200"
              aria-label="Fullscreen"
              title="Fullscreen"
            >
              <Maximize className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
