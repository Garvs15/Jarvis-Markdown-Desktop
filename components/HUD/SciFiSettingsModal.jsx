"use client";

import { useJarvisStore } from "@/lib/store";
import {
    Shield,
    Briefcase,
    Volume2,
    AlertTriangle,
    Radio,
    Square,
    Check,
    Cpu,
    FileText,
    Mic,
    MicOff,
    RotateCcw,
    Save,
    Settings,
    Sparkles,
    User,
    X,
    Zap
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const PREBUILT_VOICES = [
    {
        name: "Charon",
        tag: "RECOMMENDED",
        tone: "Refined & Authoritative (Jarvis Core)",
        desc: "Crisp, British-cadenced masculine intellect with measured cadence and understated confidence. Calibrated for high-precision autonomous operations.",
        characteristics: "Authoritative • British Articulation • Measured Precision",
        pitch: "Deep, velvety, polished masculine register",
        useCase: "Desktop automation, command execution, tactical briefings",
    },
    {
        name: "Fenrir",
        tag: "COMMANDING",
        tone: "Deep & Resonant",
        desc: "Commanding baritone delivery with weighty, measured cadence and philosophical gravitas.",
        characteristics: "Baritone • Cold & Imposing • Deep Gravitas",
        pitch: "Deep resonant baritone masculine",
        useCase: "Strategic analysis, mission-critical directives",
    },
    {
        name: "Puck",
        tag: "DYNAMIC",
        tone: "Agile & Conversational",
        desc: "Lively, energetic masculine delivery with snappy articulation. Excellent for rapid back-and-forth debugging and real-time pair programming.",
        characteristics: "Agile • Snappy • Natural Conversational Cadence",
        pitch: "Bright mid-register masculine",
        useCase: "Pair programming, rapid terminal queries, live code debugging",
    },
    {
        name: "Achird",
        tag: "TACTICAL",
        tone: "Sharp & Focused",
        desc: "Alert and disciplined delivery prioritizing raw clarity and quick execution during high-tempo tasks.",
        characteristics: "Disciplined • Focused • Rapid Cadence",
        pitch: "Crisp mid-register masculine",
        useCase: "Quick desktop shortcuts, system telemetry checks",
    },
    {
        name: "Algenib",
        tag: "STEADY",
        tone: "Steady & Confident",
        desc: "Rock-solid, steady cadence engineered for long focus sessions without auditory fatigue.",
        characteristics: "Steady • Resolute • Low Auditory Fatigue",
        pitch: "Warm low-mid masculine",
        useCase: "Prolonged coding sprints, documentation reviews",
    },
    {
        name: "Algieba",
        tag: "EXECUTIVE",
        tone: "Polished & Formal",
        desc: "Distinguished, formal articulation suitable for executive-level briefings and strategic milestones.",
        characteristics: "Formal • Dignified • Clear Diction",
        pitch: "Polished mid-register masculine",
        useCase: "Morning briefings, strategic summaries",
    },
    {
        name: "Alnilam",
        tag: "NEUTRAL",
        tone: "Studio Broadcast",
        desc: "Even, balanced acoustic profile delivering system facts and metrics with zero vocal coloration.",
        characteristics: "Neutral • Broadcast-Grade • Clean",
        pitch: "Even, neutral masculine",
        useCase: "Metric monitoring, log parsing, diagnostic readouts",
    },
    {
        name: "Enceladus",
        tag: "SERENE",
        tone: "Calm & Contemplative",
        desc: "Gentle, quiet delivery designed for quiet night shifts and low-distraction pairing.",
        characteristics: "Quiet • Low Fatigue • Soothing",
        pitch: "Low-register gentle masculine",
        useCase: "Late-night sessions, quiet office environments",
    },
    {
        name: "Iapetus",
        tag: "GRAVITAS",
        tone: "Rich & Deep",
        desc: "Substantial acoustic weight and depth, radiating quiet mastery and unflappable composure.",
        characteristics: "Rich • Gravitas • Deep Resonance",
        pitch: "Deep bass-baritone masculine",
        useCase: "Security audits, high-stakes system actions",
    },
    {
        name: "Orus",
        tag: "DIRECT",
        tone: "Efficient & Snappy",
        desc: "Direct, minimalist phrasing with zero hesitation. Designed for high-speed terminal and OS control.",
        characteristics: "Direct • Minimalist • High Velocity",
        pitch: "Bright mid-register masculine",
        useCase: "High-tempo terminal workflows, quick shell commands",
    },
    {
        name: "Rasalgethi",
        tag: "MAJESTIC",
        tone: "Resonant & Articulate",
        desc: "Expansive, resonant timbre with impeccable articulation for comprehensive project walkthroughs.",
        characteristics: "Resonant • Articulate • Commanding",
        pitch: "Resonant low-mid masculine",
        useCase: "Architecture reviews, multi-step agent plans",
    },
    {
        name: "Sadachbia",
        tag: "VERSATILE",
        tone: "Adaptive & Balanced",
        desc: "Versatile acoustic range that adapts naturally from casual chat to dense technical explanations.",
        characteristics: "Adaptive • Natural • Balanced Timbre",
        pitch: "Natural mid-register masculine",
        useCase: "General assistance, day-to-day pairing",
    },
    {
        name: "Sadaltager",
        tag: "DELIBERATE",
        tone: "Measured & Thoughtful",
        desc: "Careful, deliberate pacing that emphasizes technical precision and structural clarity.",
        characteristics: "Deliberate • Structured • Clear",
        pitch: "Warm low-mid masculine",
        useCase: "Complex problem solving, refactoring guidance",
    },
    {
        name: "Schedar",
        tag: "CRISP",
        tone: "Clear & Sharp",
        desc: "High-clarity acoustic delivery cutting through noisy environments and background audio.",
        characteristics: "High-Clarity • Punchy • Distinct",
        pitch: "Bright, articulate masculine",
        useCase: "Noisy room operations, speakerphone environments",
    },
    {
        name: "Umbriel",
        tag: "MUTED",
        tone: "Subdued & Discrete",
        desc: "Low-volume, discrete vocal presence that remains polite, unobtrusive, and razor-sharp.",
        characteristics: "Discrete • Subdued • Courteous",
        pitch: "Soft low-register masculine",
        useCase: "Discrete workplace use, private sessions",
    },
    {
        name: "Zubenelgenubi",
        tag: "SOLID",
        tone: "Full-Bodied & Reassuring",
        desc: "Warm, grounded masculine acoustic profile providing calm reassurance during high-stress operations.",
        characteristics: "Reassuring • Warm • Grounded",
        pitch: "Warm baritone masculine",
        useCase: "Incident response, debugging triage",
    },
];

export function SciFiSettingsModal({ onReconnectSession }) {
    const {
        isSettingsModalOpen,
        setIsSettingsModalOpen,
        operatorProfile,
        updateProfileApi,
        addCommsMessage,
        isMuted,
        setIsMuted,
        status,
        reconnectSession
    } = useJarvisStore();

    const [isClosing, setIsClosing] = useState(false);
    const closeTimeoutRef = useRef(null);
    const [savedSuccess, setSavedSuccess] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [hoveredVoice, setHoveredVoice] = useState(null);

    // Audio sample preview player state
    const [playingVoice, setPlayingVoice] = useState(null);
    const audioPlayerRef = useRef(null);

    // Draft state initialized from current operatorProfile
    const [draft, setDraft] = useState({
        callSign: "Sir",
        assistantName: "Jarvis",
        voiceName: "Charon",
        liveModel: "models/gemini-3.1-flash-live-preview",
        autoBriefing: true,
        enableHumor: false,
        clearance: "Class-9 Operative",
        role: "Lead Systems Architect",
        preferences: "Prefers a calm, refined, and dryly witty demeanor modeled after J.A.R.V.I.S. Values clear answers, quick execution, and understated humour.",
    });

    // Sync draft whenever model opens or profile updates
    useEffect(() => {
        if (isSettingsModalOpen) {
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
            setIsClosing(false);
            setSavedSuccess(false);
            if (operatorProfile) {
                setDraft({
                    callSign: operatorProfile.callSign || "Sir",
                    assistantName: operatorProfile.assistantName || "Jarvis",
                    voiceName: operatorProfile.voiceName || "Charon",
                    liveModel: "models/gemini-3.1-flash-live-preview",
                    autoBriefing: operatorProfile.autoBriefing !== false,
                    enableHumor: operatorProfile.enableHumor !== false,
                    clearance: operatorProfile.clearance || "Class-9 Operative",
                    role: operatorProfile.role || "Lead Systems Architect",
                    preferences: operatorProfile.preferences || "",
                });
            }
        }
    }, [isSettingsModalOpen, operatorProfile]);

    // Clean up timer and audio player on unmount
    useEffect(() => {
        return () => {
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
            if (audioPlayerRef.current) {
                audioPlayerRef.current.pause();
                audioPlayerRef.current = null;
            }
        };
    }, []);

    // Handle Play/Stop toggle for female voice samples
    const handleToggleVoicePreview = (e, voiceName) => {
        e.stopPropagation();

        if (playingVoice === voiceName) {
            if (audioPlayerRef.current) {
                audioPlayerRef.current.pause();
                audioPlayerRef.current = null;
            }
            setPlayingVoice(null);
            return;
        }

        if (audioPlayerRef.current) {
            audioPlayerRef.current.pause();
            audioPlayerRef.current = null;
        }

        try {
            const audio = new Audio(`/voice/male/${voiceName}.wav`);
            audioPlayerRef.current = audio;
            setPlayingVoice(voiceName);

            audio.onended = () => {
                setPlayingVoice(null);
                audioPlayerRef.current = null;
            };

            audio.onerror = (err) => {
                console.warn(`[SciFiSettingsModal] Failed to play voice sample for ${voiceName}:`, err);
                setPlayingVoice(null);
                audioPlayerRef.current = null;
            }

            audio.play().catch((err) => {
                console.warn('[SciFiSettingsModal] Audio Playback prevented:', err);
                setPlayingVoice(null);
                audioPlayerRef.current = null;
            });
        } catch (error) {
            console.warn(`[SciFiSettingsModal] Audio init for ${voiceName}:`, error);
            setPlayingVoice(null);
            audioPlayerRef.current = null;
        }
    };

    const triggerClose = () => {
        if (isClosing) return;
        if (audioPlayerRef.current) {
            audioPlayerRef.current.pause();
            audioPlayerRef.current = null;
        }
        setPlayingVoice(null);

        setIsClosing(true);
        closeTimeoutRef.current = setTimeout(() => {
            setIsSettingsModalOpen(false);
            setIsClosing(false);
            setSavedSuccess(false);
        }, 200); // Matches the 0.22s scifi-modal-collapse-up animation
    };

    const handleClose = () => {
        triggerClose();
    }

    // Keyboard Shortcut: Escape to close
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isSettingsModalOpen) {
                handleClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isSettingsModalOpen]);

    if (!isSettingsModalOpen && !isClosing) return null;

    const handleSave = async () => {
        setIsSaving(true);
        const previousVoice = operatorProfile?.voiceName;
        try {
            await updateProfileApi(draft);
            setSavedSuccess(true);
            addCommsMessage(
                "system",
                `[SETTINGS]  Neural Vault synchronized. Address: "${draft.callsign}", Vocal Core: "${draft.voiceName}", Intelligence Engine: "gemini-3.1-flash-live".`
            );

            // Reconnect live session if active or connecting, or if vocal core was changed or humor toggled
            const previousHumor = operatorProfile?.enableHumor !== false;
            const humorChanged = draft.enableHumor !== previousHumor;
            const reconnectFn = onReconnectSession || reconnectSession;

            if (reconnectFn && (status !== "DISCONNECTED" || draft.voiceName !== previousVoice || humorChanged)) {
                addCommsMessage(
                    "system",
                    `[VOICE LINK] Re-linking live neural channel with calibrated "${draft.voiceName}" vocal core (Humor: ${draft.enableHumor ? "ON" : "OFF"})...`
                );
                const activeKey = useJarvisStore.getState().userApiKey || useJarvisStore.getState().loadStoredApiKey();
                reconnectFn(activeKey, draft.voiceName);
            }

            // Auto-Close Modal after brief confirmation flash
            setTimeout(() => {
                handleClose();
            }, 450);
        } catch (error) {
            console.error("[SciFiSettingsModal] Failed to save profile:", error);
            addCommsMessage("system", `[ERROR] Failed to save settings: ${error.message}`);
        } finally {
            setIsSaving(false);
        }
    };

    const handleResetDefaults = () => {
        setDraft({
            callSign: "Sir",
            assistantName: "Jarvis",
            voiceName: "Charon",
            liveModel: "models/gemini-3.1-flash-live-preview",
            autoBriefing: true,
            enableHumor: false,
            clearance: "Class-9 Operative",
            role: "Lead Systems Architect",
            preferences: "Prefers a calm, refined, and dryly witty demeanor modeled after J.A.R.V.I.S. Values clear answers, quick execution, and understated humour.",
        });
    };

    const activeVoiceObj = PREBUILT_VOICES.find((v) => v.name === draft.voiceName) || PREBUILT_VOICES[0];
    const displayedVoice = hoveredVoice || activeVoiceObj;

    return (
        <div onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
        }} className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none transition-all duration-200 ${isClosing
            ? "opacity-0 backdrop-blur-none pointer-events-none"
            : "opacity-100 backdrop-blur-md"
            }`}>
            {/* SciFi Shutter Unfold / Collapse Modal Container */}
            <div className={`relative w-full max-w-2xl max-h-[90vh] bg-[rgba(0,12,24,0.65)] backdrop-blur-xl backdrop-saturate-150 border border-[rgba(0,229,176,0.25)] shadow-[0_0_40px_rgba(0,229,176,0.12),inset_0_1px_0_rgba(255,255,255,0.06)] chamfer-xl overflow-hidden flex flex-col gap-3 text-[#F0F2F8] font-mono ${isClosing ? "scifi-modal-collapse-up" : "scifi-modal-unfold-down"
                }`}>
                {/* Holographic Top Accent Bar */}
                <div className="mx-6  mt-1 h-0.5 w-[calc(100%-48px)] bg-linear-to-r from-[#00E5B0] via-[#7FFFE0] to-[#00E5B0] animate-pulse" />

                {/* Modal Header */}
                <div className="px-6 pt-3 flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 chamfer-xs bg-[rgba(0,229,176,0.1)] border border-[rgba(0,229,176,0.3)] shadow-[0_0_10px_rgba(0,229,176,0.2)]">
                            <Settings className="w-4 h-4 text-[#00E5B0]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold tracking-wider text-white flex items-center gap-2">
                                OPERATIVE SETTINGS MATRIX
                                <span className="text-[10px] px-1.5 py-0.2 chamfer-xs bg-[rgba(0,229,176,0.2)] border border-[rgba(0,229,176,0.4)] text-[#00E5B0] font-bold">
                                    GEMINI 3.1 LIVE
                                </span>
                            </span>
                            <span className="text-[10px] text-[#7A8A99]">
                                Neural Profile Customization, Directives &amp; Jarvis Vocal Matrix
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-1.5 chamfer-xs border border-white/10 hover:border-[#00E5B0] hover:bg-[#00E5B0]/20 hover:text-[#00E5B0] text-[#7A8A99] transition-all cursor-pointer"
                        title="Close Settings (Esc)">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Scrollable Form body */}
                <div className="px-6 py-2 overflow-y-auto max-h-[calc(90vh-140px)] flex flex-col gap-4 text-xs">
                    {/* Section 1: Operative Identity  */}
                    <div className="flex flex-col gap-2 p-3 chamfer-md bg-[rgba(5,5,8,0.7)] border border-white/5">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-[#00E5B0] flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-[#00E5B0]" /> OPERATIVE IDENTITY &amp; DESIGNATION
                            </span>
                            <span className="text-[9px] text-[#7A8A99]">Direct Address Calibration</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="" className="text-[10px] text-[#7A8A99] font-medium flex items-center justify-between">
                                    <span className="">Name to Call (Strict Address):</span>
                                    <span className="text-[9px] text-[#00E5B0] font-bold">MANDATORY</span>
                                </label>
                                <input
                                    type="text"
                                    value={draft.callSign}
                                    onChange={(e) => setDraft({ ...draft, callSign: e.target.value })}
                                    placeholder="e.g. Sir, Tony, Davies, Commander"
                                    className="bg-black/60 border border-white/10 chamfer-xs px-2.5 py-1.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00E5B0] focus:shadow-[0_0_8px_rgba(0,229,176,0.2)] transition-all font-mono"
                                />
                                <span className="text-[9px] text-[#7A8A99">
                                    Jarvis is instructed to address you directly by this exact callsign.
                                </span>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="" className="text-[10px] text-[#7A8A99] font-medium">Professional Role:</label>
                                <input
                                    type="text"
                                    value={draft.clearance}
                                    onChange={(e) => setDraft({ ...draft, clearance: e.target.value })}
                                    placeholder="e.g. Class-9 Operative, MERN Expert"
                                    className="bg-black/60 border border-white/10 chamfer-xs px-2.5 py-1.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00E5B0] transition-all font-mono"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Gemini Live Intelligence Core (Locked Dedicated Engine) */}
                    <div className="flex flex-col gap-2 p-3 chamfer-md bg-[rgba(5,5,8,0.7)] border border-white/5">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-[#00E5B0] flex items-center gap-1.5">
                                <Cpu className="w-3.5 h-3.5 text-[#00E5B0]" /> GEMINI 3.1 LIVE INTELLIGENCE CORE
                            </span>
                            <span className="text-[9px] text-[#7A8A99]">
                                Status: <span className="text-[#00E5B0] font-bold">LOCKED // EXCLUSIVE CORE</span>
                            </span>
                        </div>

                        <div className="p-3 chamfer-sm bg-[rgba(0,229,176,0.06)] border border-[#00E5B0]/40 shadow-[0_0_15px_rgba(0,229,176,0.15)] flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-[#00E5B0] animate-pulse" />
                                    <span className="text-xs font-bold font-mono text-white">Gemini 3.1 Flash Live</span>
                                    <span className="text-[8px] px-1.5 py-0.5 chamfer-xs font-bold font-mono tracking-wider bg-[rgba(255,68,68,0.2)] border border-[rgba(255,68,68,0.5)] text-[#FF4444]">
                                        NEXT-GEN PREVIEW // SUB-600MS
                                    </span>
                                </div>
                                <span className="text-[9px] text-[#00E5B0] font-mono font-bold flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-[#00E5B0] animate-pulse" />
                                    ACTIVE OPERATIVE CORE
                                </span>
                            </div>
                            <div className="text-[10px] text-[#7A8A99] font-mono">models/gemini-3.1-flash-live-preview</div>
                            <p className="text-[11px] text-[#A6AFC2] leading-snug">
                                Cutting-edge multimodal live audio engine with sub-second voice-to-voice response, native acoustic reasoning, and natural conversational cadence. Calibrated for J.A.R.V.I.S. Mark I.
                            </p>
                            <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-white/5 text-[9px] font-mono">
                                <span className="text-[#00E5B0]">Latency: &lt; 500ms bidirectional</span>
                                <span className="text-[#7A8A99]">|</span>
                                <span className="text-[#00E5B0]">Audio Ingest: 16kHz Int16 PCM</span>
                                <span className="text-[#7A8A99]">|</span>
                                <span className="text-[#00E5B0]">Voice Stream: 24kHz Raw Linear</span>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Assistant Codename & Male Vocal Matrix with Playable Sample Previews */}
                    <div className="flex flex-col gap-2.5 p-3 chamfer-md bg-[rgba(5,5,8,0.7)] border border-white/5">
                        <span className="text-[11px] font-bold text-[#00E5B0] flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-[#00E5B0]" /> OPERATIONAL DIRECTIVES & PREFERENCES
                        </span>
                        <span className="text-[10px] text-[#7A8A99]">
                            Custom behavioral directives injected directly into Jarvis's system prompt:
                        </span>
                        <textarea
                            rows={3}
                            value={draft.preferences}
                            onChange={(e) => setDraft({ ...draft, preferences: e.target.value })}
                            placeholder="e.g. Prefers concise tactical briefings, high-speed execution, dark aesthetics..."
                            className="bg-black/60 border border-white/10 chamfer-xs p-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00E5B0] focus:shadow-[0_0_8px_rgba(0,229,176,0.2)] transition-all font-mono resize-none"
                        />
                    </div>

                    {/* Section 4: Automation & Protocol Toggles */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 chamfer-md bg-[rgba(5,5,8,0.7)] border border-white/5">
                        <div className="flex items-center justify-between p-2 chamfer-sm bg-black/40 border border-white/5">
                            <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                                    <Sparkles className="w-3 h-3 text-[#FFAA00]" /> Morning Briefing on Connect
                                </span>
                                <span className="text-[9px] text-[#7A8A99]">
                                    Auto-brief news and telemetry after startup greeting
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setDraft({ ...draft, autoBriefing: !draft.autoBriefing })}
                                className={`px-2.5 py-1 chamfer-btn text-[10px] font-mono font-bold transition-all cursor-pointer ${draft.autoBriefing
                                    ? "bg-[rgba(0,229,176,0.2)] border border-[#00E5B0] text-[#00E5B0]"
                                    : "bg-white/5 border border-white/10 text-[#7A8A99]"
                                    }`}>
                                {draft.autoBriefing ? "ENABLED" : "DISABLED"}
                            </button>
                        </div>

                        <div className="flex items-center justify-between p-2 chamfer-sm bg-black/40 border border-white/5">
                            <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                                    {isMuted ? (
                                        <MicOff className="w-3 h-3 text-[#00E5B0]" />
                                    ) : (
                                        <Mic className="w-3 h-3 text-[#00E5B0]" />
                                    )}
                                    Microphone Default State
                                </span>
                                <span className="text-[9px] text-[#7A8A99]">
                                    Current state: {isMuted ? "Muted (Silent)" : "Live (Listening)"}
                                </span>
                            </div>
                            <button type="button"
                                onClick={() => setIsMuted(!isMuted)}
                                className={`px-2.5 py-1 chamfer-btn text-[10px] font-mono font-bold transition-all cursor-pointer ${isMuted
                                    ? "bg-[rgba(0,229,176,0.2)] border border-[#00E5B0] text-[#00E5B0]"
                                    : "bg-[rgba(0,229,176,0.2)] border border-[#00E5B0] text-[#00E5B0]"
                                    }`}>
                                {isMuted ? "MUTED" : "LIVE"}
                            </button>
                        </div>

                        {/* Sarcastic Banter Protocol Toggle Switch */}
                        <div className="flex items-center justify-between p-2 chamfer-sm bg-black/40 border border-white/5 col-span-1 sm:col-span-2">
                            <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-white flex items-center gap-1.5">
                                    <Sparkles className="w-3 h-3 text-[#00E5B0]" /> Sarcastic Banter Protocol
                                </span>
                                <span className="text-[9px] text-[#7A8A99]">
                                    When enabled, Jarvis adds more of his dry, sarcastic humour; when disabled, he stays politely matter-of-fact.
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setDraft({ ...draft, enableHumor: !draft.enableHumor })}
                                className={`px-3 py-1 chamfer-btn text-[10px] font-mono font-bold transition-all cursor-pointer ${draft.enableHumor
                                    ? "bg-[rgba(0,229,176,0.2)] border border-[#00E5B0] text-[#00E5B0] shadow-[0_0_12px_rgba(0,229,176,0.25)]"
                                    : "bg-white/5 border border-white/10 text-[#7A8A99]"
                                    }`}>
                                {draft.enableHumor ? "ENABLED" : "DISABLED"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Modal Action bar */}
                <div className="px-6 py-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 bg-[rgba(5,5,8,0.85)]">
                    <button type="button"
                        onClick={handleResetDefaults}
                        className="px-3 py-1.5 chamfer-btn text-[11px] font-medium text-[#7A8A99] hover:text-white hover:bg-white/5 border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer">
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset Defaults</span>
                    </button>

                    <div className="flex items-center gap-2">
                        {savedSuccess && (
                            <span className="text-[11px] text-[#00E5B0] flex items-center gap-1 animate-pulse">
                                <Check className="w-3.5 h-3.5 text-[#00E5B0]" /> Synchronized to Neural Vault
                            </span>
                        )}

                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-3 py-1.5 chamfer-btn text-[11px] font-medium text-[#7A8A99] hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                            Close
                        </button>

                        <button
                            type="button"
                            onClick={handleSave}
                            className="x-4 py-1.5 chamfer-btn text-[11px] font-bold bg-[#00E5B0]/15 hover:bg-[#00E5B0]/25 text-[#00E5B0] border border-[#00E5B0]/40 hover:border-[#00E5B0] shadow-[0_0_15px_rgba(0,229,176,0.2)] transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50">
                            <Save className="w-3.5 h-3.5" />
                            <span>{isSaving ? "SYNCHRONIZING..." : "SYNCHRONIZE TO NEURAL VAULT"}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}