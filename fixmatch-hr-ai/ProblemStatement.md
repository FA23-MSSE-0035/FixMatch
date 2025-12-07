# FixMatch - Problem Statement

## Problem Overview

**FixMatch** is an AI-powered HR Resume-Job Description matching assistant designed to streamline the initial candidate screening process for recruiters and HR professionals.

---

## Primary Users

1. **HR Recruiters** - Professionals who need to quickly evaluate multiple candidates against job requirements
2. **Hiring Managers** - Decision makers who want objective initial assessments of candidate fit
3. **Job Candidates** - Individuals who want to understand how well their profile matches a specific role

---

## Pain Point

### The Core Problem

Recruiters spend an average of **6-7 seconds** reviewing each resume during initial screening. With hundreds of applications per position, this leads to:

- **Inconsistent evaluations** - Human fatigue causes varying assessment quality
- **Missed qualified candidates** - Quick scans may overlook relevant experience
- **Time inefficiency** - Manual matching of skills to requirements is tedious
- **Subjective bias** - Personal preferences can influence screening decisions
- **Lack of transparency** - Candidates don't understand why they weren't selected

### Why This Matters

- Companies lose potential talent due to inefficient screening
- Recruiters experience burnout from repetitive evaluation tasks
- Candidates feel frustrated by opaque rejection processes
- Hiring decisions lack data-driven justification

---

## MVP Goal

Create a minimal viable product that:

1. Accepts resume text and job description as input
2. Uses AI to analyze and match the resume against job requirements
3. Provides an **overall match score** (percentage)
4. Breaks down analysis into key categories:
   - Education Match
   - Skills Match
   - Experience Match
5. Highlights strengths and gaps
6. Generates a downloadable PDF report

---

## Scope (In-Scope Features)

| Feature | Description |
|---------|-------------|
| Text Input | Accept resume and JD as plain text |
| AI Analysis | Use AI to extract and compare key elements |
| Match Scoring | Calculate percentage match scores |
| Category Breakdown | Analyze Education, Skills, and Experience separately |
| Gap Analysis | Identify missing requirements and existing strengths |
| PDF Export | Generate downloadable analysis report |
| Responsive UI | Work on desktop and mobile devices |

---

## Out of Scope (Not in MVP)

| Feature | Reason for Exclusion |
|---------|---------------------|
| PDF/DOCX Upload | Requires document parsing complexity |
| User Authentication | Not essential for core matching functionality |
| Database Storage | MVP focuses on single-session analysis |
| Multiple Candidate Comparison | Future enhancement |
| ATS Integration | Requires external API integrations |
| Custom Scoring Weights | Adds complexity to MVP |
| Multi-language Support | English-only for MVP |
| Interview Scheduling | Beyond scope of matching assistant |

---

## Assumptions

1. **Input Quality** - Users will provide reasonably formatted resume and JD text
2. **Language** - All inputs will be in English
3. **Internet Connectivity** - Required for AI processing
4. **Browser Compatibility** - Modern browsers (Chrome, Firefox, Safari, Edge)
5. **Single Session** - Users don't need to save/retrieve previous analyses
6. **Text-Based Input** - Users can copy-paste from documents

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Analysis Time | < 30 seconds |
| User Satisfaction | Intuitive UI requiring no training |
| Accuracy | Meaningful match scores aligned with human judgment |
| Report Quality | Clear, actionable insights in PDF |

---

## Technical Constraints

- Frontend: React + TypeScript + Tailwind CSS
- Backend: Supabase Edge Functions
- AI: Google Gemini 2.5 Flash (via Lovable AI)
- Deployment: Lovable Cloud / Local Development
