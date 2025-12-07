import jsPDF from "jspdf";
import { ResumeAnalysis } from "@/types/analysis";

export const generatePDFReport = (
  analysis: ResumeAnalysis,
  resume: string,
  jobDescription: string
) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  const addTitle = (text: string, size: number = 16) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(31, 41, 55);
    doc.text(text, margin, y);
    y += size * 0.5;
  };

  const addSubtitle = (text: string) => {
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(55, 65, 81);
    doc.text(text, margin, y);
    y += 6;
  };

  const addText = (text: string, indent: number = 0) => {
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(75, 85, 99);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    lines.forEach((line: string) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, margin + indent, y);
      y += 5;
    });
  };

  const addBulletPoint = (text: string) => {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(75, 85, 99);
    doc.text("•", margin + 5, y);
    const lines = doc.splitTextToSize(text, contentWidth - 15);
    lines.forEach((line: string, index: number) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, margin + 12, y);
      y += 5;
    });
  };

  const addScore = (label: string, score: number) => {
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    
    let color: [number, number, number] = [34, 197, 94]; // green
    if (score < 40) color = [239, 68, 68]; // red
    else if (score < 60) color = [245, 158, 11]; // amber
    else if (score < 80) color = [234, 179, 8]; // yellow
    
    doc.setTextColor(...color);
    doc.text(`${label}: ${score}/100`, margin, y);
    y += 7;
  };

  const addSeparator = () => {
    y += 3;
    doc.setDrawColor(229, 231, 235);
    doc.line(margin, y, pageWidth - margin, y);
    y += 8;
  };

  // Header
  doc.setFillColor(20, 184, 166);
  doc.rect(0, 0, pageWidth, 40, "F");
  
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text("FixMatch Report", margin, 25);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated on ${new Date().toLocaleDateString()}`, margin, 33);
  
  y = 55;

  // Overall Score
  doc.setFillColor(240, 253, 250);
  doc.roundedRect(margin, y - 5, contentWidth, 25, 3, 3, "F");
  
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(31, 41, 55);
  doc.text("Overall Match Score", margin + 5, y + 5);
  
  doc.setFontSize(24);
  const scoreColor: [number, number, number] = analysis.overallScore >= 60 ? [34, 197, 94] : [239, 68, 68];
  doc.setTextColor(...scoreColor);
  doc.text(`${analysis.overallScore}%`, pageWidth - margin - 30, y + 8);
  
  y += 30;

  // Summary
  addTitle("Executive Summary");
  y += 2;
  addText(analysis.summary);
  y += 5;

  addSeparator();

  // Education Analysis
  addTitle("Education Analysis");
  addScore("Score", analysis.education.score);
  y += 2;
  addSubtitle("Candidate Education:");
  addText(analysis.education.candidateEducation);
  y += 2;
  addSubtitle("Required Education:");
  addText(analysis.education.requiredEducation);
  y += 2;
  addSubtitle("Analysis:");
  addText(analysis.education.analysis);
  
  if (analysis.education.strengths.length > 0) {
    y += 2;
    addSubtitle("Strengths:");
    analysis.education.strengths.forEach((s) => addBulletPoint(s));
  }
  
  if (analysis.education.gaps.length > 0) {
    y += 2;
    addSubtitle("Gaps:");
    analysis.education.gaps.forEach((g) => addBulletPoint(g));
  }

  addSeparator();

  // Skills Analysis
  addTitle("Skills Analysis");
  addScore("Score", analysis.skills.score);
  y += 2;
  addText(analysis.skills.analysis);
  
  if (analysis.skills.matchedSkills.length > 0) {
    y += 2;
    addSubtitle("Matched Skills:");
    addText(analysis.skills.matchedSkills.join(", "), 5);
  }
  
  if (analysis.skills.missingSkills.length > 0) {
    y += 2;
    addSubtitle("Missing Skills:");
    addText(analysis.skills.missingSkills.join(", "), 5);
  }
  
  if (analysis.skills.additionalSkills.length > 0) {
    y += 2;
    addSubtitle("Additional Skills:");
    addText(analysis.skills.additionalSkills.join(", "), 5);
  }

  addSeparator();

  // Experience Analysis
  addTitle("Experience Analysis");
  addScore("Score", analysis.experience.score);
  y += 2;
  addSubtitle("Candidate Experience:");
  addText(analysis.experience.candidateExperience);
  y += 2;
  addSubtitle("Required Experience:");
  addText(analysis.experience.requiredExperience);
  y += 2;
  addSubtitle("Analysis:");
  addText(analysis.experience.analysis);
  
  if (analysis.experience.relevantExperience.length > 0) {
    y += 2;
    addSubtitle("Relevant Experience:");
    analysis.experience.relevantExperience.forEach((e) => addBulletPoint(e));
  }
  
  if (analysis.experience.gaps.length > 0) {
    y += 2;
    addSubtitle("Experience Gaps:");
    analysis.experience.gaps.forEach((g) => addBulletPoint(g));
  }

  addSeparator();

  // Key Insights
  addTitle("Key Insights");
  y += 2;
  
  addSubtitle("Key Strengths:");
  analysis.keyStrengths.forEach((s) => addBulletPoint(s));
  y += 3;
  
  addSubtitle("Areas for Improvement:");
  analysis.areasOfImprovement.forEach((a) => addBulletPoint(a));
  y += 3;
  
  addSubtitle("Recommendations:");
  analysis.recommendations.forEach((r) => addBulletPoint(r));

  // Footer
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(156, 163, 175);
    doc.text(
      `Page ${i} of ${pageCount} | Generated by FixMatch`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  }

  doc.save(`FixMatch_Report_${new Date().toISOString().split("T")[0]}.pdf`);
};
