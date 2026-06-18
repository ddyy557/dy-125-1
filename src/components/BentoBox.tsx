import { Utensils } from 'lucide-react';

interface BentoBoxProps {
  isOpening: boolean;
}

export default function BentoBox({ isOpening }: BentoBoxProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bento-cream/95 backdrop-blur-sm">
      <div className="perspective-1000 relative">
        <div className="relative w-72 h-48 preserve-3d">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-bento-woodLight to-bento-wood shadow-bentoLid border-4 border-bento-woodDark/30">
            <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-bento-cream to-bento-creamLight flex items-center justify-center">
              <div className="text-center">
                <Utensils className="w-12 h-12 mx-auto text-bento-matcha mb-2" />
                <p className="font-display text-lg text-bento-ink font-medium">今日便当</p>
              </div>
            </div>
          </div>

          <div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-b from-bento-wood to-bento-woodDark shadow-bentoLid border-4 border-bento-woodDark/50 origin-bottom transition-all ${
              isOpening ? 'animate-lid-open-1' : ''
            }`}
          >
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
              <div className="w-20 h-3 rounded-full bg-bento-woodDark/40 shadow-inner" />
            </div>
          </div>

          <div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-b from-bento-woodLight to-bento-wood shadow-bentoLid border-4 border-bento-woodDark/40 origin-bottom transition-all ${
              isOpening ? 'animate-lid-open-2' : ''
            }`}
            style={{ transform: 'translateY(-8px) scale(1.02)' }}
          />

          <div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-b from-bento-woodDark/30 to-bento-wood/50 shadow-bentoLid border-4 border-bento-woodDark/30 origin-bottom transition-all ${
              isOpening ? 'animate-lid-open-3' : ''
            }`}
            style={{ transform: 'translateY(-14px) scale(1.04)' }}
          />
        </div>

        <p className="mt-8 text-center font-display text-bento-inkLight text-sm animate-pulse-soft">
          {isOpening ? '正在打开便当盒...' : '准备您的便当...'}
        </p>
      </div>
    </div>
  );
}
