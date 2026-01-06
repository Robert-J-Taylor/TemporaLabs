'use client';

import { useState } from 'react';
import { mockStrategies } from '@/lib/mock/data';
import ActionDraftButton from '@/components/dashboard/ActionDraftButton';

interface ActionModalProps {
  strategy: typeof mockStrategies[0];
  onClose: () => void;
}

function ActionModal({ strategy, onClose }: ActionModalProps) {
  const actions = [
    {
      type: 'rebalance',
      description: `Rebalance ${strategy.name} allocation`,
      details: `Adjust allocation percentage for ${strategy.name}`,
    },
    {
      type: 'withdraw',
      description: `Withdraw from ${strategy.name}`,
      details: `Withdraw funds from ${strategy.name} strategy`,
    },
    {
      type: 'pause',
      description: `Pause ${strategy.name}`,
      details: `Temporarily pause ${strategy.name} strategy`,
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-tem-dark-2 rounded-xl2 p-6 border border-tem-dark-3 max-w-md w-full">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Actions for {strategy.name}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-tem-dark-3 text-tem-neutral-muted hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="space-y-2">
          {actions.map((action, index) => (
            <ActionDraftButton
              key={index}
              action={action}
              label={action.description}
              variant="outline"
              size="md"
              onClick={onClose}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function StrategiesTable() {
  const [selectedStrategy, setSelectedStrategy] = useState<typeof mockStrategies[0] | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-tem-accent';
      case 'pending':
        return 'text-yellow-400';
      case 'paused':
        return 'text-tem-neutral-muted';
      default:
        return 'text-tem-neutral-muted';
    }
  };

  return (
    <>
      <div className="bg-tem-dark-2 rounded-xl2 p-6 border border-tem-dark-3">
        <h3 className="text-xl font-semibold text-white mb-4">Strategies / Assets</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-tem-dark-3">
                <th className="text-left py-3 px-4 text-sm font-semibold text-tem-neutral-muted">Name</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-tem-neutral-muted">Type</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-tem-neutral-muted">Allocation %</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-tem-neutral-muted">Est. APY</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-tem-neutral-muted">Status</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-tem-neutral-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockStrategies.map((strategy) => (
                <tr
                  key={strategy.id}
                  className="border-b border-tem-dark-3 hover:bg-tem-dark-3/50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-white font-medium">{strategy.name}</td>
                  <td className="py-3 px-4 text-sm text-tem-neutral-muted">{strategy.type}</td>
                  <td className="py-3 px-4 text-sm text-white text-right font-mono">{strategy.allocation}%</td>
                  <td className="py-3 px-4 text-sm text-tem-accent text-right font-mono">{strategy.apy}%</td>
                  <td className="py-3 px-4">
                    <span className={`text-sm font-medium ${getStatusColor(strategy.status)}`}>
                      {strategy.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedStrategy(strategy)}
                      className="p-2 rounded-lg hover:bg-tem-dark-3 text-tem-neutral-muted hover:text-white transition-colors"
                      aria-label="Actions"
                    >
                      ⋯
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedStrategy && (
        <ActionModal
          strategy={selectedStrategy}
          onClose={() => setSelectedStrategy(null)}
        />
      )}
    </>
  );
}

