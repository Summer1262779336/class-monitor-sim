import clsx from 'clsx';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max: number;
  color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'cyan' | 'orange' | 'teal' | 'magenta';
  label?: string;
  showValue?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

const colorMap = {
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  red: 'bg-red-500',
  yellow: 'bg-yellow-400',
  purple: 'bg-purple-500',
  cyan: 'bg-cyan-400',
  orange: 'bg-orange-400',
  teal: 'bg-teal-500',
  magenta: 'bg-fuchsia-500',
};

export default function ProgressBar({
  value,
  max,
  color = 'blue',
  label,
  showValue = true,
  className,
  icon
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={clsx('w-full', className)}>
      <div className="flex justify-between items-end mb-1">
        {label && (
          <div className="flex items-center gap-1.5 font-bold text-gray-700 text-sm">
            {icon && <span className="text-base opacity-80">{icon}</span>}
            <span>{label}</span>
          </div>
        )}
        {showValue && (
          <span className="font-bold text-gray-800 text-sm">
            {value}
          </span>
        )}
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
        <motion.div
          className={clsx('h-2 rounded-full', colorMap[color])}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
