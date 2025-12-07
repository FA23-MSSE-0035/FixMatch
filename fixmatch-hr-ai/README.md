# FixMatch - AI-Powered HR Resume Matching System

## Overview

FixMatch is an intelligent HR assistant that helps recruiters quickly evaluate how well a candidate's resume matches a specific job description. The system uses AI to extract key elements (skills, experience, qualifications) and provides detailed matching analysis with downloadable PDF reports.

---

## Features

- ✅ **Resume-JD Matching** - Paste resume and job description for instant analysis
- ✅ **Overall Match Score** - Percentage-based compatibility rating
- ✅ **Category Breakdown** - Detailed analysis of Education, Skills, and Experience
- ✅ **Gap Analysis** - Identifies missing requirements and existing strengths
- ✅ **PDF Reports** - Download comprehensive analysis reports
- ✅ **Responsive Design** - Works on desktop and mobile devices

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Tailwind CSS |
| Backend | Supabase Edge Functions |
| AI Engine | Google Gemini 2.5 Flash (via Lovable AI) |
| PDF Generation | jsPDF |

---

## How to Run Locally

### Prerequisites

- Node.js v18 or higher
- npm (comes with Node.js)

### Installation Steps

```bash
# Step 1: Clone the repository
git clone <https://github.com/RehanAhmed994/fixmatch-hr-ai.git>

# Step 2: Navigate to project directory
cd fixmatch

# Step 3: Install dependencies
npm install

# Step 4: Start development server
npm run dev
```

The application will open at `http://localhost:8080`

---

## Example Usage

### Input: Resume
```
John Doe
Software Engineer

Education:
- BS Computer Science, MIT, 2020

Experience:
- 3 years at Google as Full Stack Developer
- Built React applications with TypeScript

Skills:
- JavaScript, TypeScript, React, Node.js, PostgreSQL
```

### Input: Job Description
```
Senior Frontend Developer

Requirements:
- 3+ years frontend experience
- Proficiency in React and TypeScript
- Bachelor's degree in Computer Science
```

### Output: Analysis Results
- **Overall Score**: 82%
- **Education**: 85% - CS degree matches requirement
- **Skills**: 78% - React, TypeScript matched; CSS frameworks gap
- **Experience**: 80% - 3 years aligns with requirements
- **Key Insights**: Strong technical match, consider CSS framework training

---

## Project Structure

```
fixmatch/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── InputSection.tsx
│   │   ├── ResultsSection.tsx
│   │   ├── ScoreCircle.tsx
│   │   └── AnalysisCard.tsx
│   ├── pages/
│   │   └── Index.tsx        # Main page
│   ├── types/
│   │   └── analysis.ts      # TypeScript interfaces
│   ├── utils/
│   │   └── pdfGenerator.ts  # PDF report generation
│   └── index.css            # Global styles
├── supabase/
│   └── functions/
│       └── analyze-resume/  # AI analysis edge function
├── ProblemStatement.md      # Problem definition
├── UseCases.md              # Use cases & design
├── TestPlan.md              # Test cases
├── AI-log.md                # AI tools usage log
├── UI-Sketch-and-Vision.md  # UI design documentation
├── ReleaseRoadmap.md        # Product evolution plan
└── README.md                # This file
```

---

## Documentation Files

| File | Description |
|------|-------------|
| `ProblemStatement.md` | Pain point, users, scope, assumptions |
| `UseCases.md` | 3 detailed use cases + system design |
| `TestPlan.md` | 5 test cases with results |
| `AI-log.md` | AI tools used, prompts, reflections |
| `UI-Sketch-and-Vision.md` | UI wireframes and future vision |
| `ReleaseRoadmap.md` | 3-month, 1-year, 2-year evolution plan |

---


