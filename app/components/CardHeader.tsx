// components/CardHeader.tsx
import SoulWare from './SoulWare';

interface CardHeaderProps {
  currentScenario: number; // 0-6 for nano-case progress
  phaseLabel?: string; // Custom label for each page
  showModuleTitle?: boolean;
}

export default function CardHeader({ currentScenario, phaseLabel, showModuleTitle = true }: CardHeaderProps) {
  // Simple progress calculation
  let progressPercent = 0;
  
  if (currentScenario === 0) {
    progressPercent = 50;
  } else if (currentScenario >= 1 && currentScenario <= 6) {
    progressPercent = 50 + (currentScenario / 6) * 37.5;
  } else {
    progressPercent = 100;
  }

  return (
    <div className="text-center mb-8">
      {showModuleTitle && (
        <h2 className="font-oswald uppercase text-[#FF6B35] mb-2 text-xl md:text-2xl font-semibold tracking-wide">
          <SoulWare /> OS // Quack for Courage Module
        </h2>
      )}
      
      <p className="font-inter text-[#2C2C25] opacity-80 text-sm md:text-base mb-4">
        Override Sequence // Level 1 – Awareness Patch
      </p>

      <div className="mt-6">
        <p className="text-xs text-[#2C2C25]/60 text-center mb-2 font-inter">
          {phaseLabel || `Patch Timeline // Mission 1 Progress: ${currentScenario} of 6 completed`}
        </p>

        <div className="w-full h-2 rounded-full bg-gray-200 max-w-xl mx-auto">
          <div
            className="h-2 rounded-full bg-[#FF6B35] transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
