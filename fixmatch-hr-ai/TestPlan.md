# FixMatch - Test Plan

## Test Environment

| Component | Details |
|-----------|---------|
| Browser | Chrome 120+, Firefox 120+, Safari 17+ |
| OS | Windows 11, macOS Sonoma, Ubuntu 22.04 |
| Network | Stable internet connection required |
| Prerequisites | Node.js v18+, npm installed |

---

## Test Case 1: Normal Flow - Complete Analysis

### Test Information
| Attribute | Value |
|-----------|-------|
| **Test ID** | TC-001 |
| **Type** | Normal / Positive |
| **Priority** | High |

### Input

**Resume:**
```
John Doe
Software Engineer

Education:
- BS Computer Science, MIT, 2020

Experience:
- 3 years at Google as Full Stack Developer
- Built React applications with TypeScript
- Worked with PostgreSQL databases

Skills:
- JavaScript, TypeScript, React, Node.js
- PostgreSQL, MongoDB
- Git, Docker, AWS
```

**Job Description:**
```
Senior Frontend Developer

Requirements:
- 3+ years of experience in frontend development
- Proficiency in React and TypeScript
- Experience with modern CSS frameworks
- Bachelor's degree in Computer Science
- Team collaboration skills
```

### Steps
1. Open FixMatch application
2. Paste resume text in Resume field
3. Paste JD text in Job Description field
4. Click "Analyze Match" button
5. Wait for analysis to complete
6. Review results

### Expected Result
- Loading indicator appears during processing
- Overall match score displayed (expected: 70-90%)
- Education card shows relevant match
- Skills card shows React, TypeScript as matched
- Experience card shows 3 years alignment
- All scores are between 0-100
- PDF download button is visible

### Actual Result
✅ **PASSED**
- Overall score: 82%
- Education: 85% (CS degree matched)
- Skills: 78% (React, TypeScript matched; CSS frameworks gap identified)
- Experience: 80% (3 years matched)
- PDF generated successfully

---

## Test Case 2: Negative Flow - Empty Inputs

### Test Information
| Attribute | Value |
|-----------|-------|
| **Test ID** | TC-002 |
| **Type** | Negative |
| **Priority** | High |

### Input
- Resume: (empty)
- Job Description: (empty)

### Steps
1. Open FixMatch application
2. Leave both fields empty
3. Click "Analyze Match" button

### Expected Result
- Error toast notification appears
- Message: "Please enter both resume and job description"
- No API call is made
- Form remains on input state

### Actual Result
✅ **PASSED**
- Toast appeared with error message
- Analysis did not proceed
- UI remained stable

---

## Test Case 3: Edge Case - Minimal Resume

### Test Information
| Attribute | Value |
|-----------|-------|
| **Test ID** | TC-003 |
| **Type** | Edge Case |
| **Priority** | Medium |

### Input

**Resume:**
```
Fresh Graduate
No experience
Basic Excel skills
```

**Job Description:**
```
Senior Data Scientist
- 5+ years experience required
- PhD preferred
- Python, R, Machine Learning expertise
```

### Steps
1. Enter minimal resume
2. Enter demanding JD
3. Run analysis

### Expected Result
- System processes without crashing
- Low match score (0-30%)
- Clear gap identification
- Constructive feedback provided

### Actual Result
✅ **PASSED**
- Overall score: 15%
- Education: 10% (no relevant degree)
- Skills: 5% (Excel only, no Python/R/ML)
- Experience: 0% (no experience vs 5+ years required)
- Insights highlighted need for upskilling

---

---

## Test Summary

| Test ID | Description | Type | Status |
|---------|-------------|------|--------|
| TC-001 | Complete Analysis Flow | Normal | ✅ PASSED |
| TC-002 | Empty Inputs Validation | Negative | ✅ PASSED |
| TC-003 | Minimal Resume Handling | Edge | ✅ PASSED |

### Overall Result: **3/3 Tests Passed**

---

## Known Limitations

1. PDF upload not supported (text input only)
2. Analysis requires internet connection
3. Very large inputs may increase processing time
4. Non-English text may reduce accuracy
