import { GoogleGenAI, Modality } from "@google/genai";
import { motion } from "motion/react";
import { useState } from "react";
import { Sparkles, Music, Loader2, Play, Pause } from "lucide-react";

export default function AnthemGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [anthemText, setAnthemText] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const generateAnthem = async () => {
    if (!prompt) return;
    setLoading(true);
    setAnthemText("");
    setAudioUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      // 1. Generate Lyrics
      const lyricsResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Create a powerful, cinematic event anthem lyrics for: ${prompt}. 
        The tone should be high-end, inspiring, and energetic. 
        Include a Verse, Chorus, and Outro. Keep it concise but impactful.`,
      });
      
      const lyrics = lyricsResponse.text || "Failed to generate lyrics.";
      setAnthemText(lyrics);

      // 2. Generate Audio (TTS)
      const ttsResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Read this event anthem with a deep, cinematic, and professional announcer voice: ${lyrics}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Charon" }, // Deep voice
            },
          },
        },
      });

      const base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const url = `data:audio/mp3;base64,${base64Audio}`;
        setAudioUrl(url);
        const newAudio = new Audio(url);
        setAudio(newAudio);
        newAudio.onended = () => setIsPlaying(false);
      }
    } catch (error) {
      console.error("Error generating anthem:", error);
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-bold tracking-widest uppercase mb-6">
            <Sparkles size={14} /> AI Powered Feature
          </div>
          <h1 className="text-5xl md:text-7xl font-display mb-8">Event Anthem</h1>
          <p className="text-white/50 text-xl leading-relaxed">
            Turn your event vision into a custom walk-on song or cinematic announcement. Powered by JJ Audio's AI technology.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-widest text-white/40 uppercase">Describe Your Event Vision</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/40 transition-colors text-lg"
                placeholder="e.g. A high-stakes tech conference launch in Kampala with a focus on innovation and the future of Africa..."
              ></textarea>
            </div>

            <button
              onClick={generateAnthem}
              disabled={loading || !prompt}
              className="w-full bg-white text-dark py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" /> GENERATING ANTHEM...
                </>
              ) : (
                <>
                  <Music /> CREATE MY ANTHEM
                </>
              )}
            </button>
          </div>

          {anthemText && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 pt-12 border-t border-white/10"
            >
              <div className="flex flex-col md:flex-row gap-12">
                <div className="flex-1">
                  <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase mb-6">Generated Lyrics</h3>
                  <div className="prose prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-white/80 leading-relaxed text-lg bg-transparent p-0 border-none">
                      {anthemText}
                    </pre>
                  </div>
                </div>
                
                {audioUrl && (
                  <div className="md:w-64">
                    <h3 className="text-xs font-bold tracking-widest text-white/40 uppercase mb-6">Preview Audio</h3>
                    <div className="bg-white/10 rounded-2xl p-6 flex flex-col items-center text-center">
                      <button
                        onClick={togglePlay}
                        className="w-20 h-20 rounded-full bg-white text-dark flex items-center justify-center mb-4 hover:scale-110 transition-transform"
                      >
                        {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                      </button>
                      <span className="text-sm font-bold">Cinematic Voice</span>
                      <span className="text-xs text-white/40">Ready to play on your sound system</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
