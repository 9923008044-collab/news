import React from 'react';
import { Check, Circle, Clock } from 'lucide-react';

interface TimelineEvent {
  status: string;
  timestamp: string;
  worker?: string;
  verification?: string;
}

interface StatusTimelineProps {
  timeline: TimelineEvent[];
  currentStatus: string;
}

export function StatusTimeline({ timeline, currentStatus }: StatusTimelineProps) {
  const statusOrder = ['Reported', 'Assigned', 'In Progress', 'Cleaned', 'Closed'];
  
  const isCompleted = (status: string) => {
    const currentIndex = statusOrder.indexOf(currentStatus);
    const statusIndex = statusOrder.indexOf(status);
    return statusIndex <= currentIndex;
  };

  const getEventForStatus = (status: string) => {
    return timeline.find(event => event.status === status);
  };

  return (
    <div className="space-y-6">
      {statusOrder.map((status, index) => {
        const event = getEventForStatus(status);
        const completed = isCompleted(status);
        const isCurrent = status === currentStatus;

        return (
          <div key={status} className="relative">
            {/* Connecting Line */}
            {index < statusOrder.length - 1 && (
              <div
                className={`
                  absolute left-6 top-12 w-0.5 h-12
                  ${completed ? 'bg-gradient-to-b from-blue-500 to-blue-600' : 'bg-white/10'}
                `}
              />
            )}

            {/* Timeline Item */}
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div
                className={`
                  relative z-10 flex items-center justify-center w-12 h-12 rounded-full
                  transition-all duration-500
                  ${completed
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-[0_0_20px_rgba(59,130,246,0.5)]'
                    : 'bg-white/5 border-2 border-white/20'
                  }
                  ${isCurrent ? 'ring-4 ring-blue-500/30 scale-110' : ''}
                `}
              >
                {completed ? (
                  <Check className="text-white" size={24} />
                ) : isCurrent ? (
                  <Clock className="text-blue-400 animate-pulse" size={24} />
                ) : (
                  <Circle className="text-white/40" size={24} />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-2">
                <div className="flex items-center justify-between mb-1">
                  <h4
                    className={`
                      font-semibold text-lg
                      ${completed ? 'text-white' : 'text-white/50'}
                    `}
                  >
                    {status}
                  </h4>
                  {isCurrent && (
                    <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider px-2 py-1 bg-blue-500/20 rounded-full">
                      Current
                    </span>
                  )}
                </div>

                {event && (
                  <div className="space-y-1">
                    <p className="text-sm text-white/60">
                      {new Date(event.timestamp).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    {event.worker && (
                      <p className="text-sm text-blue-400">
                        Assigned to: {event.worker}
                      </p>
                    )}
                    {event.verification && (
                      <p className="text-sm text-green-400">
                        {event.verification}
                      </p>
                    )}
                  </div>
                )}

                {!event && !completed && (
                  <p className="text-sm text-white/40">Pending...</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
