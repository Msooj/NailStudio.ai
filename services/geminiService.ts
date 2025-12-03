import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a nail try-on image using the Gemini Nano Banana model.
 * 
 * @param imageBase64 - The base64 string of the user's uploaded hand image.
 * @param designPrompt - The specific description of the nails to generate.
 * @param shapePrompt - The specific description of the nail shape.
 * @param referenceImageBase64 - (Optional) Base64 string of a reference style image.
 * @returns The base64 data of the generated image.
 */
export const generateNailTryOn = async (
  imageBase64: string,
  designPrompt: string,
  shapePrompt: string,
  referenceImageBase64?: string | null
): Promise<string> => {
  try {
    // Clean base64 strings
    const cleanHandBase64 = imageBase64.split(',')[1] || imageBase64;
    
    // Prepare prompt parts
    const parts: any[] = [
      {
        inlineData: {
          data: cleanHandBase64,
          mimeType: 'image/jpeg', 
        },
      }
    ];

    let fullPrompt = `
      Task: Virtual Nail Try-On.
      Input: A photo of a hand.
      Goal: Replace the fingernails with a specific design and shape.
    `;

    // If reference image exists, add it to parts and update prompt
    if (referenceImageBase64) {
      const cleanRefBase64 = referenceImageBase64.split(',')[1] || referenceImageBase64;
      parts.push({
        inlineData: {
          data: cleanRefBase64,
          mimeType: 'image/jpeg',
        },
      });

      fullPrompt += `
        INPUTS PROVIDED:
        1. First Image: Main photo of a hand (the user's hand).
        2. Second Image: Reference photo showing a specific nail art style.

        STYLE INSTRUCTION:
        - Analyze the nail art design, color, pattern, and finish in the Second Image (Reference).
        - Apply this EXACT style to the fingernails of the First Image (Hand).
      `;
    } else {
      fullPrompt += `
        Target Design: "${designPrompt}"
      `;
    }

    fullPrompt += `
      Target Shape: "${shapePrompt}"
      
      CRITICAL INSTRUCTIONS:
      1. PRESERVE THE IMAGE: The output must have the EXACT SAME framing, aspect ratio, hand pose, skin texture, and background as the first image (the hand). Do not crop.
      2. RESHAPE NAILS: Change the fingernail shape to "${shapePrompt}". 
         - Ensure the tips match the requested shape (e.g., Stiletto is pointed, Coffin is flat-tipped).
      3. APPLY ART: Apply the requested design with realistic glossy textures.
      4. BLEND: The new nails must look attached to the original fingers naturally.
      
      Return ONLY the modified image of the hand.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          ...parts,
          { text: fullPrompt },
        ],
      },
    });

    // Extract image from response
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return part.inlineData.data;
      }
    }
    
    throw new Error("No image generated in the response");

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};