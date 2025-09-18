
import { GoogleGenAI, Type } from "@google/genai";
import type { HealthReport, PredictionResult, SymptomPrediction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const predictOutbreak = async (report: Omit<HealthReport, 'id' | 'date'>): Promise<PredictionResult> => {
  const prompt = `
    Analyze the following health and environmental data from a rural area in Northern India to predict the risk of a water-borne disease outbreak.

    Data:
    - District: ${report.district}
    - Block: ${report.block}
    - Village: ${report.village}
    - Season: ${report.season}
    - New Diarrhea Cases (24h): ${report.diarrhea}
    - New Cholera Cases (24h): ${report.cholera}
    - New Typhoid Cases (24h): ${report.typhoid}
    - New Hepatitis Cases (24h): ${report.hepatitis}
    - Water Turbidity (NTU): ${report.waterQuality.turbidity} (Safe: <5, High Risk: >10)
    - Water pH: ${report.waterQuality.ph} (Safe: 6.5-8.5)
    - Water E. coli Count (CFU/100ml): ${report.waterQuality.eColi} (Safe: 0, High Risk: >10)

    Based on this data, provide a JSON response with a risk assessment and actionable recommendations. The risk level should be one of 'Low', 'Medium', 'High', or 'Critical'. The summary should be a concise, one-sentence explanation. Recommended actions should be brief, practical steps for local health officials. Identify the specific zone (format: 'district-block') as a hotspot if risk is High or Critical.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskLevel: {
            type: Type.STRING,
            enum: ['Low', 'Medium', 'High', 'Critical'],
            description: "The calculated risk level for a disease outbreak."
          },
          predictionSummary: {
            type: Type.STRING,
            description: "A concise, one-sentence summary of the current situation and risk."
          },
          recommendedActions: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING
            },
            description: "A list of 3-5 brief, actionable recommendations for health officials."
          },
          hotspotZones: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    zoneId: { 
                        type: Type.STRING,
                        description: "The identifier for the zone, formatted as 'district-block' in lowercase."
                    },
                    riskLevel: {
                        type: Type.STRING,
                        enum: ['Low', 'Medium', 'High', 'Critical'],
                        description: "The specific risk level for this zone."
                    }
                }
            },
            description: "A list of zones identified as hotspots with their corresponding risk levels."
          }
        },
        required: ["riskLevel", "predictionSummary", "recommendedActions", "hotspotZones"]
      },
    },
  });

  const jsonText = response.text.trim();
  try {
    const parsedResult = JSON.parse(jsonText);
    
    // Ensure hotspotZones has the correct format
    if (parsedResult.hotspotZones && Array.isArray(parsedResult.hotspotZones)) {
        parsedResult.hotspotZones = parsedResult.hotspotZones.map((zone: any) => ({
            zoneId: (zone.zoneId || `${report.district.toLowerCase()}-${report.block.toLowerCase()}`).replace(/\s+/g, '-'),
            riskLevel: zone.riskLevel || 'Low'
        }));
    } else {
        parsedResult.hotspotZones = [];
    }

    // If no hotspot was identified but risk is high, add the current zone
    if ((parsedResult.riskLevel === 'High' || parsedResult.riskLevel === 'Critical') && parsedResult.hotspotZones.length === 0) {
      parsedResult.hotspotZones.push({
        zoneId: `${report.district.toLowerCase()}-${report.block.toLowerCase()}`.replace(/\s+/g, '-'),
        riskLevel: parsedResult.riskLevel
      });
    }


    return parsedResult;
  } catch (error) {
    console.error("Failed to parse Gemini JSON response:", jsonText, error);
    throw new Error("Invalid JSON response from AI service.");
  }
};


export const predictSymptoms = async (symptoms: string[]): Promise<SymptomPrediction> => {
    const prompt = `
      A user in Northern India is experiencing the following symptoms: ${symptoms.join(', ')}. 
      Based on these symptoms, analyze the potential for common water-borne diseases in that region (like Cholera, Typhoid, Hepatitis, Diarrhea, etc.).
      
      Provide a JSON response with:
      1. A list of potential diseases, each with a likelihood ('High', 'Medium', or 'Low').
      2. A list of general, safe, recommended next steps.
      3. A mandatory, clear disclaimer that this is not a medical diagnosis and a professional doctor must be consulted.
    `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    potentialDiseases: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                diseaseName: {
                                    type: Type.STRING,
                                    description: "Name of the potential disease."
                                },
                                likelihood: {
                                    type: Type.STRING,
                                    enum: ['High', 'Medium', 'Low'],
                                    description: "Likelihood of the disease based on symptoms."
                                }
                            },
                             required: ["diseaseName", "likelihood"]
                        }
                    },
                    recommendations: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        },
                        description: "List of general recommended actions for the user."
                    },
                    disclaimer: {
                        type: Type.STRING,
                        description: "Mandatory disclaimer about not being a medical diagnosis."
                    }
                },
                required: ["potentialDiseases", "recommendations", "disclaimer"]
            }
        }
    });

    const jsonText = response.text.trim();
    try {
        const parsedResult = JSON.parse(jsonText);
        return parsedResult;
    } catch (error) {
        console.error("Failed to parse Gemini JSON response for symptoms:", jsonText, error);
        throw new Error("Invalid JSON response from AI symptom service.");
    }
};
