import { useEffect, useState } from "react";

interface ScoreCircleProps {
  score: number;
  size?: "sm" | "md" | "lg";
  label?: string;
  delay?: number;
}

export const ScoreCircle = ({ score, size = "md", label, delay = 0 }: ScoreCircleProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const sizeConfig = {
    sm: { width: 80, strokeWidth: 6, fontSize: "text-xl", labelSize: "text-xs" },
    md: { width: 120, strokeWidth: 8, fontSize: "text-3xl", labelSize: "text-sm" },
    lg: { width: 180, strokeWidth: 10, fontSize: "text-5xl", labelSize: "text-base" },
  };

  const config = sizeConfig[size];
  const radius = (config.width - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (animatedScore / 100) * circumference;

  const getScoreColor = (score: number): string => {
    if (score >= 80) return "hsl(var(--score-excellent))";
    if (score >= 60) return "hsl(var(--score-good))";
    if (score >= 40) return "hsl(var(--score-fair))";
    return "hsl(var(--score-poor))";
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      let start = 0;
      const increment = score / 50;
      const interval = setInterval(() => {
        start += increment;
        if (start >= score) {
          setAnimatedScore(score);
          clearInterval(interval);
        } else {
          setAnimatedScore(Math.round(start));
        }
      }, 20);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [score, delay]);

  return (
    <div 
      className={`flex flex-col items-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="relative" style={{ width: config.width, height: config.width }}>
        <svg className="transform -rotate-90" width={config.width} height={config.width}>
          {/* Background circle */}
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth={config.strokeWidth}
          />
          {/* Progress circle */}
          <circle
            cx={config.width / 2}
            cy={config.width / 2}
            r={radius}
            fill="none"
            stroke={getScoreColor(score)}
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${config.fontSize} font-bold text-foreground`}>
            {animatedScore}
          </span>
          <span className="text-xs text-muted-foreground">/ 100</span>
        </div>
      </div>
      {label && (
        <span className={`mt-2 ${config.labelSize} font-medium text-muted-foreground text-center`}>
          {label}
        </span>
      )}
    </div>
  );
};
