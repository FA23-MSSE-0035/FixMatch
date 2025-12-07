# FixMatch - AI Tools Usage Log

## Overview

This document logs all AI tools used during the development of FixMatch, including prompts, purposes, and reflections on their usefulness and limitations.

---

## AI Tools Used

| Tool | Purpose | Usage Extent |
|------|---------|--------------|
| **Lovable AI** | Primary development tool |
| **Google Gemini 2.5 Flash** | Resume-JD analysis engine | Core AI functionality |

---

## Development Prompts Log

### Prompt 1: Initial Project Setup

**Prompt:**
```
I need an AI-based HR system named FixMatch. The system will collect the candidate’s resume and the job description, then analyze and match the resume against the JD. It should provide a detailed match report covering education, skills, experience, and all relevant sections. At the end, it should also provide an option to download a PDF report.
```

**Purpose:** Initialize the complete FixMatch project with all core features

**What AI Generated:**
- Edge function for AI analysis
- PDF report generation
- Responsive design

**Reflection:**
- ✅ AI understood requirements
- ✅ Generated complete working application
- ✅ Followed best practices (TypeScript, component structure)
---

### Prompt 2: Local Setup Instructions

**Prompt:**
```
I uploaded my project into git and also clone into desired folder now required command to run locally
```

**Purpose:** Get instructions to run the project locally

**What AI Provided:**
- Step-by-step npm commands
- Explanation of Supabase backend connection
- Troubleshooting tips

**Reflection:**
- ✅ Clear, actionable instructions
- ✅ Correct technical commands


---

## Core AI Functionality: Resume Analysis

### AI Model Used
**Google Gemini 2.5 Flash** (via Lovable AI integration)

### Analysis Prompt Template
```
You are an expert HR analyst. Analyze the following resume against the 
job description and provide a detailed matching analysis.

Resume:
${resume}

Job Description:
${jobDescription}

Provide your analysis in the following JSON format:
{
  "overallScore": <0-100>,
  "summary": "<2-3 sentence executive summary>",
  "education": {
    "score": <0-100>,
    "details": "<analysis>",
    "matches": ["<matching qualifications>"],
    "gaps": ["<missing qualifications>"]
  },
  "skills": {
    "score": <0-100>,
    "matched": ["<skills present in both>"],
    "missing": ["<required but not in resume>"],
    "additional": ["<in resume but not required>"]
  },
  "experience": {
    "score": <0-100>,
    "details": "<analysis>",
    "strengths": ["<strong points>"],
    "gaps": ["<areas lacking>"]
  },
  "keyInsights": ["<3-5 actionable insights>"]
}
```

**Purpose:** Extract structured analysis from AI for resume-JD matching

**Reflection:**
- ✅ Consistent JSON output format
- ✅ Accurate skill extraction
- ✅ Meaningful scoring
- ⚠️ Occasional variations in scoring strictness
- ⚠️ May struggle with highly specialized/technical roles


