import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreCircle } from "./ScoreCircle";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, AlertCircle, Plus } from "lucide-react";

interface AnalysisCardProps {
  title: string;
  icon: ReactNode;
  score: number;
  delay?: number;
  children: ReactNode;
}

export const AnalysisCard = ({ title, icon, score, delay = 0, children }: AnalysisCardProps) => {
  return (
    <Card 
      className="glass-card overflow-hidden animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="border-b border-border/50 bg-gradient-card">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3 text-lg font-semibold">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              {icon}
            </div>
            {title}
          </CardTitle>
          <ScoreCircle score={score} size="sm" delay={delay + 200} />
        </div>
      </CardHeader>
      <CardContent className="p-5">
        {children}
      </CardContent>
    </Card>
  );
};

interface SkillBadgeListProps {
  skills: string[];
  variant: "matched" | "missing" | "additional";
}

export const SkillBadgeList = ({ skills, variant }: SkillBadgeListProps) => {
  const config = {
    matched: { 
      icon: <CheckCircle2 className="w-3 h-3" />, 
      className: "bg-score-excellent/10 text-score-excellent border-score-excellent/30" 
    },
    missing: { 
      icon: <XCircle className="w-3 h-3" />, 
      className: "bg-score-poor/10 text-score-poor border-score-poor/30" 
    },
    additional: { 
      icon: <Plus className="w-3 h-3" />, 
      className: "bg-primary/10 text-primary border-primary/30" 
    },
  };

  const { icon, className } = config[variant];

  if (skills.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <Badge 
          key={index} 
          variant="outline" 
          className={`${className} flex items-center gap-1.5 px-2.5 py-1`}
        >
          {icon}
          {skill}
        </Badge>
      ))}
    </div>
  );
};

interface GapListProps {
  items: string[];
  variant: "gap" | "strength";
}

export const GapList = ({ items, variant }: GapListProps) => {
  if (items.length === 0) return null;

  const icon = variant === "gap" 
    ? <AlertCircle className="w-4 h-4 text-score-fair flex-shrink-0 mt-0.5" />
    : <CheckCircle2 className="w-4 h-4 text-score-excellent flex-shrink-0 mt-0.5" />;

  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
          {icon}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};
