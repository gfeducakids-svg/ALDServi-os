"use client";

import { Mic } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface AIVoiceInputProps {
  onStart?: () => void;
  onStop?: (audioBlob: Blob) => void;
  onTranscription?: (text: string) => void;
  visualizerBars?: number;
  className?: string;
  disabled?: boolean;
}

export function AIVoiceInput({
  onStart,
  onStop,
  onTranscription,
  visualizerBars = 48,
  className,
  disabled = false,
}: AIVoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [time, setTime] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const visualizerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isRecording) {
      intervalId = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    } else {
      setTime(0);
    }
    return () => clearInterval(intervalId);
  }, [isRecording]);

  const startRecording = async () => {
    if (disabled) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      onStart?.();
      setIsRecording(true);
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = recorder;
      
      // Setup audio visualizer
      if (isClient) {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        audioContextRef.current = audioContext;
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        analyserRef.current = analyser;
        visualize();
      }

      recorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        onStop?.(audioBlob);
        // Clean up stream tracks
        stream.getTracks().forEach(track => track.stop());
        if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
          audioContextRef.current.close();
        }
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };

      recorder.start();
    } catch (err) {
      console.error("Error accessing microphone:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };
  
  const visualize = () => {
    if (!analyserRef.current || !visualizerRef.current) return;
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    const draw = () => {
      animationFrameRef.current = requestAnimationFrame(draw);
      analyserRef.current!.getByteFrequencyData(dataArray);
      
      const bars = visualizerRef.current?.children;
      if (bars) {
        for (let i = 0; i < visualizerBars; i++) {
          const bar = bars[i] as HTMLDivElement;
          if (bar) {
            const barHeight = (dataArray[i] / 255) * 100;
            bar.style.height = `${Math.max(barHeight, 5)}%`;
          }
        }
      }
    };
    draw();
  };


  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleClick = () => {
    if (disabled) return;
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className={cn("w-full py-2", className)}>
      <div className="relative max-w-xl w-full mx-auto flex items-center flex-col gap-2">
        <button
          className={cn(
            "group w-12 h-12 rounded-full flex items-center justify-center transition-colors border",
            isRecording
              ? "bg-red-500/20 border-red-500"
              : "bg-background hover:bg-muted",
            disabled && "cursor-not-allowed opacity-50"
          )}
          type="button"
          onClick={handleClick}
          disabled={disabled}
        >
          <Mic className={cn("w-6 h-6", isRecording ? "text-red-500" : "text-foreground/70")} />
        </button>

        <span
          className={cn(
            "font-mono text-xs transition-opacity duration-300",
            isRecording
              ? "text-foreground/70"
              : "text-foreground/30"
          )}
        >
          {formatTime(time)}
        </span>

        <div ref={visualizerRef} className="h-6 w-48 flex items-center justify-center gap-0.5">
          {[...Array(visualizerBars)].map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-0.5 rounded-full transition-all duration-100",
                isRecording
                  ? "bg-foreground/50"
                  : "bg-foreground/10 h-1"
              )}
            />
          ))}
        </div>

        <p className="h-4 text-xs text-foreground/70">
          {disabled ? "Processando..." : isRecording ? "Gravando... clique para parar" : "Clique para falar"}
        </p>
      </div>
    </div>
  );
}
