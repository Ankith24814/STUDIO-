"use server";

import {
  analyzeCareerFromProfile,
  type CareerProfileInput,
  type CareerProfileOutput,
} from "@/ai/flows/career-analyzer";

export async function getCareerAnalysis(
  input: CareerProfileInput
): Promise<{
  success: boolean;
  data?: CareerProfileOutput;
  error?: string;
}> {
  try {
    const result = await analyzeCareerFromProfile(input);
    if (!result || !result.careers) {
      return {
        success: false,
        error: "The analysis returned an empty result. Please try again.",
      };
    }
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    const errorMessage =
      e instanceof Error ? e.message : "An unknown error occurred.";
    return {
      success: false,
      error: `Failed to analyze career profile: ${errorMessage}`,
    };
  }
}
