'use client';

/**
 * FEW-SHOT TRAINING PANEL
 *
 * AI training workflow that learns from minimal examples (2 lots)
 * 4-step process:
 * 1. Draw 2 example lots manually
 * 2. Auto-train AI model from examples
 * 3. Detect similar lots across the phase
 * 4. Review and submit detected lots
 *
 * Features:
 * - Step-by-step wizard interface
 * - Progress indicators
 * - Similarity threshold slider
 * - Pattern naming and saving
 * - Real-time detection preview
 */

import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Coordinate, Lot } from '@/types/phases';
import {
  Brain,
  CheckCircle,
  Circle,
  Wand2,
  Search,
  Save,
  AlertCircle,
  ChevronRight,
  Loader2,
} from 'lucide-react';

interface FewShotTrainingPanelProps {
  communityId: string | number;
  phaseId: string | number;
  exampleLots: Lot[]; // Lots drawn as examples (should be 2)
  onTrainingComplete?: (detectedLots: Lot[]) => void;
  onClose?: () => void;
}

type TrainingStep = 'draw' | 'train' | 'detect' | 'review';

interface TrainingState {
  currentStep: TrainingStep;
  patternName: string;
  similarityThreshold: number;
  savePattern: boolean;
  detectedLots: Lot[];
  trainingInProgress: boolean;
  detectionInProgress: boolean;
}

export default function FewShotTrainingPanel({
  communityId,
  phaseId,
  exampleLots,
  onTrainingComplete,
  onClose,
}: FewShotTrainingPanelProps) {
  const queryClient = useQueryClient();

  const [state, setState] = useState<TrainingState>({
    currentStep: exampleLots.length >= 2 ? 'train' : 'draw',
    patternName: '',
    similarityThreshold: 0.85,
    savePattern: false,
    detectedLots: [],
    trainingInProgress: false,
    detectionInProgress: false,
  });

  // Training mutation
  const trainMutation = useMutation({
    mutationFn: async () => {
      // TODO: Call backend few-shot training endpoint
      // POST /ml/few-shot/train
      // Body: { phase_id, example_lots, pattern_name? }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      return { success: true, model_id: 'temp-model-id' };
    },
    onSuccess: () => {
      setState((prev) => ({
        ...prev,
        currentStep: 'detect',
        trainingInProgress: false,
      }));
    },
  });

  // Detection mutation
  const detectMutation = useMutation({
    mutationFn: async () => {
      // TODO: Call backend few-shot detection endpoint
      // POST /ml/few-shot/{phase_id}/detect
      // Body: { similarity_threshold, model_id }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Mock detected lots
      const mockDetectedLots: Lot[] = [
        {
          number: 103,
          lotNumber: '103',
          status: 'available',
          builder: '',
          price: '450000',
          boundaryCoordinates: [
            { x: 100, y: 100 },
            { x: 200, y: 100 },
            { x: 200, y: 200 },
            { x: 100, y: 200 },
          ],
        },
        {
          number: 104,
          lotNumber: '104',
          status: 'available',
          builder: '',
          price: '455000',
          boundaryCoordinates: [
            { x: 210, y: 100 },
            { x: 310, y: 100 },
            { x: 310, y: 200 },
            { x: 210, y: 200 },
          ],
        },
      ];

      return mockDetectedLots;
    },
    onSuccess: (detectedLots) => {
      setState((prev) => ({
        ...prev,
        detectedLots,
        currentStep: 'review',
        detectionInProgress: false,
      }));
    },
  });

  const handleTrain = () => {
    setState((prev) => ({ ...prev, trainingInProgress: true }));
    trainMutation.mutate();
  };

  const handleDetect = () => {
    setState((prev) => ({ ...prev, detectionInProgress: true }));
    detectMutation.mutate();
  };

  const handleSubmit = () => {
    if (onTrainingComplete) {
      onTrainingComplete(state.detectedLots);
    }
    if (onClose) {
      onClose();
    }
  };

  const steps = [
    {
      id: 'draw' as TrainingStep,
      label: 'Draw Examples',
      icon: Circle,
      description: 'Draw 2 example lots manually',
    },
    {
      id: 'train' as TrainingStep,
      label: 'Train Model',
      icon: Brain,
      description: 'AI learns from your examples',
    },
    {
      id: 'detect' as TrainingStep,
      label: 'Detect Similar',
      icon: Search,
      description: 'Find similar lots in phase',
    },
    {
      id: 'review' as TrainingStep,
      label: 'Review & Submit',
      icon: CheckCircle,
      description: 'Review detected lots',
    },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === state.currentStep);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Wand2 className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Few-Shot AI Training</h2>
            <p className="text-sm text-gray-500">Teach AI with just 2 example lots</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStepIndex;
            const isCompleted = index < currentStepIndex;
            const isUpcoming = index > currentStepIndex;

            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center flex-1">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : isActive
                        ? 'bg-purple-600 text-white ring-4 ring-purple-100'
                        : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  {/* Label */}
                  <p
                    className={`text-xs font-medium text-center ${
                      isActive ? 'text-purple-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-400 text-center mt-1">{step.description}</p>
                </div>
                {/* Arrow */}
                {index < steps.length - 1 && (
                  <ChevronRight
                    className={`w-5 h-5 mx-2 ${
                      isCompleted ? 'text-green-500' : 'text-gray-300'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="border-t pt-6">
        {/* Step 1: Draw Examples */}
        {state.currentStep === 'draw' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    Draw 2 Example Lots
                  </p>
                  <p className="text-sm text-blue-700 mt-1">
                    On the canvas, manually draw boundaries for 2 representative lots.
                    The AI will learn the pattern and find similar lots automatically.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Example Lots Drawn:</span>
                <span className="text-2xl font-bold text-purple-600">
                  {exampleLots.length} / 2
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all"
                  style={{ width: `${(exampleLots.length / 2) * 100}%` }}
                ></div>
              </div>
            </div>

            {exampleLots.length >= 2 && (
              <button
                onClick={() => setState((prev) => ({ ...prev, currentStep: 'train' }))}
                className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Continue to Training</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Step 2: Train Model */}
        {state.currentStep === 'train' && (
          <div className="space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Brain className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-purple-900">
                    Train AI Model
                  </p>
                  <p className="text-sm text-purple-700 mt-1">
                    The AI will analyze your 2 example lots and learn the pattern to detect
                    similar lots across the entire phase.
                  </p>
                </div>
              </div>
            </div>

            {/* Pattern Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pattern Name (Optional)
              </label>
              <input
                type="text"
                value={state.patternName}
                onChange={(e) => setState((prev) => ({ ...prev, patternName: e.target.value }))}
                placeholder="e.g., Corner Lots, Standard 50x100"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Save Pattern Checkbox */}
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={state.savePattern}
                onChange={(e) => setState((prev) => ({ ...prev, savePattern: e.target.checked }))}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm text-gray-700">Save pattern for future use</span>
            </label>

            <button
              onClick={handleTrain}
              disabled={state.trainingInProgress || trainMutation.isPending}
              className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {state.trainingInProgress || trainMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Training AI Model...</span>
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5" />
                  <span>Start Training</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 3: Detect Similar */}
        {state.currentStep === 'detect' && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Search className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-900">
                    Detect Similar Lots
                  </p>
                  <p className="text-sm text-green-700 mt-1">
                    The trained AI will now scan the entire phase map to find lots with
                    similar shapes and patterns.
                  </p>
                </div>
              </div>
            </div>

            {/* Similarity Threshold */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Similarity Threshold
                </label>
                <span className="text-sm font-bold text-purple-600">
                  {(state.similarityThreshold * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                step="5"
                value={state.similarityThreshold * 100}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    similarityThreshold: parseInt(e.target.value) / 100,
                  }))
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Less strict (more results)</span>
                <span>More strict (fewer results)</span>
              </div>
            </div>

            <button
              onClick={handleDetect}
              disabled={state.detectionInProgress || detectMutation.isPending}
              className="w-full px-4 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {state.detectionInProgress || detectMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Detecting Similar Lots...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Start Detection</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {state.currentStep === 'review' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    Review Detected Lots
                  </p>
                  <p className="text-sm text-blue-700 mt-1">
                    {state.detectedLots.length} similar lots were detected. Review them on
                    the canvas and submit to add them to the phase.
                  </p>
                </div>
              </div>
            </div>

            {/* Detection Results */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-center">
                <p className="text-4xl font-bold text-purple-600 mb-2">
                  {state.detectedLots.length}
                </p>
                <p className="text-sm text-gray-600">Lots Detected</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={() => setState((prev) => ({ ...prev, currentStep: 'detect' }))}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Adjust & Re-detect
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Submit {state.detectedLots.length} Lots</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
