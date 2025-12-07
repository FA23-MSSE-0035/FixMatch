import { FileText, Briefcase, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InputSectionProps {
  resume: string;
  setResume: (value: string) => void;
  jobDescription: string;
  setJobDescription: (value: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const InputSection = ({
  resume,
  setResume,
  jobDescription,
  setJobDescription,
  onAnalyze,
  isLoading,
}: InputSectionProps) => {
  const canAnalyze = resume.trim().length > 50 && jobDescription.trim().length > 50;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Resume Input */}
        <Card className="glass-card overflow-hidden animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <CardHeader className="border-b border-border/50 bg-gradient-card">
            <CardTitle className="flex items-center gap-3 text-lg font-semibold">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              Candidate Resume
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <Textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste the candidate's resume here...&#10;&#10;Include education, work experience, skills, certifications, and any other relevant information."
              className="min-h-[300px] resize-none border-0 bg-transparent focus-visible:ring-0 text-foreground placeholder:text-muted-foreground/60"
            />
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {resume.length} characters
              </span>
              {resume.length > 0 && resume.length < 50 && (
                <span className="text-score-fair">Minimum 50 characters required</span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Job Description Input */}
        <Card className="glass-card overflow-hidden animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <CardHeader className="border-b border-border/50 bg-gradient-card">
            <CardTitle className="flex items-center gap-3 text-lg font-semibold">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              Job Description
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <Textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here...&#10;&#10;Include required qualifications, responsibilities, skills, and experience requirements."
              className="min-h-[300px] resize-none border-0 bg-transparent focus-visible:ring-0 text-foreground placeholder:text-muted-foreground/60"
            />
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {jobDescription.length} characters
              </span>
              {jobDescription.length > 0 && jobDescription.length < 50 && (
                <span className="text-score-fair">Minimum 50 characters required</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analyze Button */}
      <div className="mt-8 flex justify-center animate-slide-up" style={{ animationDelay: "0.3s" }}>
        <Button
          onClick={onAnalyze}
          disabled={!canAnalyze || isLoading}
          size="lg"
          className="h-14 px-10 text-lg font-semibold bg-gradient-primary hover:opacity-90 transition-all duration-300 shadow-glow disabled:opacity-50 disabled:shadow-none"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Analyze Match
            </>
          )}
        </Button>
      </div>
    </section>
  );
};
