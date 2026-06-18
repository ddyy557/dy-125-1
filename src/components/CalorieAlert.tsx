import { AlertTriangle, X } from 'lucide-react';

interface CalorieAlertProps {
  currentCalories: number;
  limit: number;
  onClose?: () => void;
}

export default function CalorieAlert({ currentCalories, limit, onClose }: CalorieAlertProps) {
  const isOver = currentCalories > limit;
  const percentage = Math.min((currentCalories / limit) * 100, 100);

  if (!isOver) return null;

  const overAmount = currentCalories - limit;

  return (
    <div className="bg-gradient-to-r from-bento-salmon to-bento-salmon/90 text-white rounded-xl p-4 shadow-lg animate-slide-down">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 animate-pulse-soft">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-sm">热量超标啦 🍱</p>
          <p className="text-xs opacity-90 mt-0.5">
            已超过 {overAmount} 卡路里，今日份小贪心~
          </p>
          <div className="mt-2 h-1.5 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${Math.min(percentage, 150)}%` }}
            />
          </div>
          <p className="text-xs opacity-80 mt-1.5">
            建议热量 {limit} 卡 / 当前 {currentCalories} 卡
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="w-6 h-6 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="关闭提示"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
