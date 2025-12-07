import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { resume, jobDescription } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Analyzing resume against job description...");

    const systemPrompt = `You are an expert HR analyst specializing in resume-job matching. Analyze the candidate's resume against the job description and provide a detailed matching analysis.

You MUST respond with valid JSON in this exact format:
{
  "overallScore": <number 0-100>,
  "education": {
    "score": <number 0-100>,
    "candidateEducation": "<summary of candidate's education>",
    "requiredEducation": "<education requirements from JD>",
    "analysis": "<detailed analysis of education match>",
    "gaps": ["<list of gaps if any>"],
    "strengths": ["<list of strengths if any>"]
  },
  "skills": {
    "score": <number 0-100>,
    "matchedSkills": ["<skills that match>"],
    "missingSkills": ["<required skills candidate lacks>"],
    "additionalSkills": ["<extra skills candidate has>"],
    "analysis": "<detailed analysis of skills match>"
  },
  "experience": {
    "score": <number 0-100>,
    "candidateExperience": "<summary of candidate's experience>",
    "requiredExperience": "<experience requirements from JD>",
    "relevantExperience": ["<relevant experience points>"],
    "analysis": "<detailed analysis of experience match>",
    "gaps": ["<experience gaps if any>"]
  },
  "summary": "<overall summary of the candidate's fit for the role>",
  "recommendations": ["<actionable recommendations for the candidate>"],
  "keyStrengths": ["<top 3 strengths>"],
  "areasOfImprovement": ["<top 3 areas to improve>"]
}

Be thorough, fair, and provide actionable insights. Score realistically - don't inflate scores.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { 
            role: "user", 
            content: `CANDIDATE RESUME:\n${resume}\n\n---\n\nJOB DESCRIPTION:\n${jobDescription}\n\nPlease analyze this resume against the job description and provide a detailed matching analysis in the JSON format specified.` 
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Usage limit reached. Please check your Lovable AI credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response from AI");
    }

    console.log("AI response received, parsing JSON...");

    // Extract JSON from the response (handle markdown code blocks)
    let jsonStr = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1].trim();
    }

    const analysis = JSON.parse(jsonStr);

    return new Response(JSON.stringify({ success: true, analysis }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in analyze-resume function:", error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Failed to analyze resume" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
