"use client";

import React, { useRef, useState } from "react";
import {
  Download,
  Maximize,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

const DEFAULT_VIDEO_SRC = "/videos/NLP__Your_Course_Roadmap.mp4";
const DEFAULT_VIDEO_FILENAME = "NLP__Your_Course_Roadmap.mp4";

export interface VideoOverviewPlayerProps {
  src?: string;
  filename?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  poster?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function VideoOverviewPlayer({
  src = DEFAULT_VIDEO_SRC,
  filename = DEFAULT_VIDEO_FILENAME,
  eyebrow = "Course Video Walkthrough",
  title = "NLP Course & Syllabus Video Overview",
  subtitle,
  poster = "/images/nlp-syllabus-overview.jpg",
}: VideoOverviewPlayerProps = {}) {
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
            {eyebrow}
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-navy-950">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-slate-600 mt-0.5">{subtitle}</p>
          )}
        </div>
        <a
          href={src}
          download={filename}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-navy-900 transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-teal-700" />
          Download MP4
        </a>
      </div>

      {videoError ? (
        <div className="p-6 sm:p-8 bg-slate-50 text-center space-y-3">
          <p className="text-sm font-semibold text-navy-950">
            Unable to play <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200">{filename}</code> inline in this browser.
          </p>
          <a
            href={src}
            download={filename}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5 text-teal-300" />
            Download Video ({filename})
          </a>
        </div>
      ) : (
        <div className="bg-navy-950">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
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
