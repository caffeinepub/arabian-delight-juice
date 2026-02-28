import React from 'react';
import { CheckCircle, Clock, ChefHat, Package, Truck } from 'lucide-react';

const STAGES = [
  { key: 'Confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'Preparing', label: 'Preparing', icon: ChefHat },
  { key: 'Ready', label: 'Ready', icon: Package },
  { key: 'Delivered', label: 'Delivered', icon: Truck },
];

interface OrderStatusStepperProps {
  status: string;
}

export default function OrderStatusStepper({ status }: OrderStatusStepperProps) {
  const currentIndex = STAGES.findIndex(s => s.key === status);

  return (
    <div className="flex items-center w-full">
      {STAGES.map((stage, index) => {
        const Icon = stage.icon;
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;

        return (
          <React.Fragment key={stage.key}>
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted
                    ? 'bg-gold/30 border-2 border-gold'
                    : isCurrent
                    ? 'bg-gold border-2 border-gold animate-glow'
                    : 'bg-muted border-2 border-border'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isCompleted || isCurrent ? 'text-gold' : 'text-muted-foreground'
                  } ${isCurrent ? 'text-background' : ''}`}
                />
              </div>
              <span
                className={`text-xs font-medium text-center leading-tight ${
                  isCurrent ? 'text-gold' : isCompleted ? 'text-foreground/70' : 'text-muted-foreground'
                }`}
              >
                {stage.label}
              </span>
            </div>
            {index < STAGES.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-1 transition-all duration-300 ${
                  index < currentIndex ? 'bg-gold' : 'bg-border'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
