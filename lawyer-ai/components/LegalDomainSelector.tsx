'use client';

import { LEGAL_DOMAINS } from '@/lib/legal-prompts';

interface LegalDomainSelectorProps {
  selectedDomain: string;
  onSelectDomain: (domain: string) => void;
}

export default function LegalDomainSelector({ selectedDomain, onSelectDomain }: LegalDomainSelectorProps) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Select Legal Domain</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {LEGAL_DOMAINS.map((domain) => (
          <button
            key={domain.id}
            onClick={() => onSelectDomain(domain.id)}
            className={`p-3 rounded-xl text-left transition-all duration-200 border-2 ${
              selectedDomain === domain.id
                ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white border-blue-600 shadow-lg scale-105'
                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:shadow-md'
            }`}
          >
            <div className="font-semibold text-sm mb-1">{domain.name}</div>
            <div className={`text-xs ${selectedDomain === domain.id ? 'text-blue-100' : 'text-gray-500'}`}>
              {domain.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
