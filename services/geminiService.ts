import { GoogleGenAI, Type } from "@google/genai";
import { Classification, DetectionResult } from "../types";

/**
 * Analyzes audio content using Gemini 3 Pro for forensic deepfake detection.
 * Follows a strict multi-stage evaluation pipeline with language suppression protocols.
 */
export const analyzeAudioContent = async (base64Audio: string, mimeType: string = "audio/mp3"): Promise<DetectionResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Audio,
            },
          },
          {
            text: `Act as a senior forensic audio analyst. Perform a multi-stage signal evaluation to verify authenticity. 

REPORTING PROTOCOL (STRICT):
Use CONCISE, DECISIVE, and DIAGNOSTIC terminology. Avoid speculative or vague language.

- FOR LIKELY_HUMAN: 
  * Explicitly suppress all mentions of AI, deepfakes, or synthetic markers.
  * Focus exclusively on why the signal aligns with organic biological speech. 
  * Highlight forensic indicators remaining within natural human variability ranges.
  * Example: "Spectral flux consistent with organic biological speech."

- FOR INCONCLUSIVE: 
  * Maintain absolute neutrality. 
  * Document signal degradation (e.g., SNR < 10dB) or conflicting forensic indicators without speculation.
  * Do not mention AI probability if indicators are truly ambiguous.

- FOR LIKELY_AI: 
  * Use direct diagnostic assertions of synthetic artifacts.
  * Example: "Detected abnormal pitch stability inconsistent with spontaneous human speech."

DETECTION PIPELINE:
STAGE 1: SIGNAL VIABILITY (Noise floor, SNR, clipping).
STAGE 2: PROSODIC VARIANCE (Pitch jitter/shimmer, temporal irregularity).
STAGE 3: SPECTRAL ARTIFACTS (Vocoder residue, vertical aliasing).
STAGE 4: LINGUISTIC CADENCE (Articulatory timing vs. biological models).

CONFIDENCE CALIBRATION:
- DEFINITIVE (0.91 - 0.99): Anomalies/Markers confirmed across THREE+ stages.
- STRONG (0.75 - 0.90): Markers confirmed in exactly two stages.
- MODERATE (0.60 - 0.74): Single-stage marker or conflicting data.
- AMBIGUOUS (< 0.60): Degraded signal or insufficient sample duration.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            classification: {
              type: Type.STRING,
              description: "LIKELY_AI, LIKELY_HUMAN, or INCONCLUSIVE",
            },
            confidence_score: {
              type: Type.NUMBER,
              description: "Calibrated cumulative evidence score (0.0-1.0).",
            },
            explanation: {
              type: Type.STRING,
              description: "Concise diagnostic summary. For LIKELY_HUMAN, focus on natural variability alignment."
            },
            features: {
              type: Type.OBJECT,
              properties: {
                prosody: { type: Type.STRING, description: "Diagnostic prosodic finding. Focus on natural human range for LIKELY_HUMAN." },
                spectral_artifacts: { type: Type.STRING, description: "Diagnostic spectral finding. Focus on biological spectral signature for LIKELY_HUMAN." },
                linguistic_consistency: { type: Type.STRING, description: "Diagnostic linguistic finding. Focus on articulatory cadence timing." },
              },
            },
          },
          required: ["classification", "confidence_score", "explanation", "features"],
        },
      },
    });

    const jsonStr = response.text?.trim() || "{}";
    const result = JSON.parse(jsonStr);
    
    let finalClass = result.classification as Classification;
    let finalScore = result.confidence_score;

    // Decisive claiming threshold
    if (finalScore < 0.70) {
      finalClass = Classification.INCONCLUSIVE;
    }

    // High bar for synthetic assertions
    if (finalClass === Classification.LIKELY_AI && finalScore < 0.75) {
      finalClass = Classification.INCONCLUSIVE;
    }

    return {
      classification: finalClass,
      confidence_score: finalScore,
      explanation: result.explanation,
      features: result.features,
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      classification: Classification.INCONCLUSIVE,
      confidence_score: 0.0,
      explanation: "Forensic pipeline interruption. Signal analysis failure.",
      features: {
        prosody: "Observation unavailable.",
        spectral_artifacts: "Observation unavailable.",
        linguistic_consistency: "Observation unavailable."
      }
    };
  }
};