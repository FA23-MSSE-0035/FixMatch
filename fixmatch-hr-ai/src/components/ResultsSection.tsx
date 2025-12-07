import { GraduationCap, Wrench, Briefcase, Target, Download, Lightbulb, TrendingUp, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreCircle } from "./ScoreCircle";
import { AnalysisCard, SkillBadgeList, GapList } from "./AnalysisCard";
import { ResumeAnalysis } from "@/types/analysis";
import { generatePDFReport } from "@/utils/pdfGenerator";

interface ResultsSectionProps {
  analysis: ResumeAnalysis;
  resume: string;
  jobDescription: string;
}

export const ResultsSection = ({ analysis, resume, jobDescription }: ResultsSectionProps) => {
  const handleDownloadPDF = () => {
    generatePDFReport(analysis, resume, jobDescription);
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
      {/* Overall Score */}
      <Card className="glass-card overflow-hidden mb-8 animate-scale-in">
        <CardContent className="p-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <ScoreCircle score={analysis.overallScore} size="lg" label="Overall Match Score" delay={100} />
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl font-bold text-foreground mb-3">Match Analysis Complete</h2>
              <p className="text-muted-foreground leading-relaxed max-w-2xl">
                {analysis.summary}
              </p>
              <Button
                onClick={handleDownloadPDF}
                className="mt-6 bg-gradient-primary hover:opacity-90 shadow-glow"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Score Breakdown */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <AnalysisCard
          title="Education"
          icon={<GraduationCap className="w-5 h-5 text-primary" />}
          score={analysis.education.score}
          delay={200}
        >
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Candidate's Education</h4>
              <p className="text-sm text-muted-foreground">{analysis.education.candidateEducation}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Required Education</h4>
              <p className="text-sm text-muted-foreground">{analysis.education.requiredEducation}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Analysis</h4>
              <p className="text-sm text-muted-foreground">{analysis.education.analysis}</p>
            </div>
            {analysis.education.strengths.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Strengths</h4>
                <GapList items={analysis.education.strengths} variant="strength" />
              </div>
            )}
            {analysis.education.gaps.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Gaps</h4>
                <GapList items={analysis.education.gaps} variant="gap" />
              </div>
            )}
          </div>
        </AnalysisCard>

        <AnalysisCard
          title="Skills"
          icon={<Wrench className="w-5 h-5 text-primary" />}
          score={analysis.skills.score}
          delay={300}
        >
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{analysis.skills.analysis}</p>
            {analysis.skills.matchedSkills.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Matched Skills</h4>
                <SkillBadgeList skills={analysis.skills.matchedSkills} variant="matched" />
              </div>
            )}
            {analysis.skills.missingSkills.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Missing Skills</h4>
                <SkillBadgeList skills={analysis.skills.missingSkills} variant="missing" />
              </div>
            )}
            {analysis.skills.additionalSkills.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Bonus Skills</h4>
                <SkillBadgeList skills={analysis.skills.additionalSkills} variant="additional" />
              </div>
            )}
          </div>
        </AnalysisCard>

        <AnalysisCard
          title="Experience"
          icon={<Briefcase className="w-5 h-5 text-primary" />}
          score={analysis.experience.score}
          delay={400}
        >
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Candidate's Experience</h4>
              <p className="text-sm text-muted-foreground">{analysis.experience.candidateExperience}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Required Experience</h4>
              <p className="text-sm text-muted-foreground">{analysis.experience.requiredExperience}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1">Analysis</h4>
              <p className="text-sm text-muted-foreground">{analysis.experience.analysis}</p>
            </div>
            {analysis.experience.relevantExperience.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Relevant Experience</h4>
                <GapList items={analysis.experience.relevantExperience} variant="strength" />
              </div>
            )}
            {analysis.experience.gaps.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Experience Gaps</h4>
                <GapList items={analysis.experience.gaps} variant="gap" />
              </div>
            )}
          </div>
        </AnalysisCard>
      </div>

      {/* Key Insights */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="glass-card animate-slide-up" style={{ animationDelay: "500ms" }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-5 h-5 text-score-excellent" />
              Key Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <GapList items={analysis.keyStrengths} variant="strength" />
          </CardContent>
        </Card>

        <Card className="glass-card animate-slide-up" style={{ animationDelay: "600ms" }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="w-5 h-5 text-score-fair" />
              Areas to Improve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <GapList items={analysis.areasOfImprovement} variant="gap" />
          </CardContent>
        </Card>

        <Card className="glass-card animate-slide-up" style={{ animationDelay: "700ms" }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="w-5 h-5 text-primary" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Target className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
