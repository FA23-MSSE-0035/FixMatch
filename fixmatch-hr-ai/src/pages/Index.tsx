import { useState } from "react";
import { Header } from "@/components/Header";
import { InputSection } from "@/components/InputSection";
import { ResultsSection } from "@/components/ResultsSection";
import { ResumeAnalysis } from "@/types/analysis";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    setIsLoading(true);
    setAnalysis(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-resume", {
        body: { resume, jobDescription },
      });

      if (error) {
        throw new Error(error.message || "Failed to analyze resume");
      }

      if (data.error) {
        throw new Error(data.error);
      }

      if (data.success && data.analysis) {
        setAnalysis(data.analysis);
        toast({
          title: "Analysis Complete",
          description: "Your resume has been analyzed successfully!",
        });
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <Header />

      <main className="pb-16">
        {/* Hero Section */}
        <section className="text-center py-12 px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 animate-fade-in">
            Find Your Perfect
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Match</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Upload a candidate's resume and job description to get an AI-powered analysis 
            with detailed matching scores for education, skills, and experience.
          </p>
        </section>

        <InputSection
          resume={resume}
          setResume={setResume}
          jobDescription={jobDescription}
          setJobDescription={setJobDescription}
          onAnalyze={handleAnalyze}
          isLoading={isLoading}
        />

        {analysis && (
          <ResultsSection 
            analysis={analysis} 
            resume={resume} 
            jobDescription={jobDescription} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center">
        <p className="text-sm text-muted-foreground">
          Powered by AI • Built for HR Professionals
        </p>
      </footer>
    </div>
  );
};

export default Index;
