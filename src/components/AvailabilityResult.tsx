
import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { CheckResult } from '../lib/types';
import { explainAvailability, ExplanationInput } from '../lib/mockLlm';

interface AvailabilityResultProps {
  result: CheckResult;
  explanationInput?: ExplanationInput;
}

export function AvailabilityResult({
  result,
  explanationInput
}: AvailabilityResultProps) {
  const [explanation, setExplanation] = useState('');
  const [explainedInput, setExplainedInput] = useState('');

  const inputKey = JSON.stringify(explanationInput);

  async function handleExplain() {
    if (!explanationInput) return;
    setExplanation(await explainAvailability(explanationInput));
    setExplainedInput(inputKey);
  }

  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border p-4 transition-all ${
        result.available
          ? 'border-emerald-200 bg-emerald-50'
          : 'border-rose-200 bg-rose-50'
      }`}
    >
      {result.available ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600" />
      ) : (
        <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600" />
      )}

      <div>
        <p
          className={`text-sm font-bold ${
            result.available ? 'text-emerald-800' : 'text-rose-800'
          }`}
        >
          {result.available ? 'Available' : 'Unavailable'}
        </p>

        <p
          className={`mt-0.5 text-sm ${
            result.available ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {result.message}
        </p>

        {explanationInput && (
          <button
            type="button"
            onClick={handleExplain}
            className="mt-3 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Explain availability
          </button>
        )}

        {explanationInput && explanation && explainedInput === inputKey && (
          <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-3">
            <p className="text-xs font-bold text-blue-800">
              Mock-generated explanation
            </p>
            <p className="mt-1 text-sm text-slate-700" role="status">
              {explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
