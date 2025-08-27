import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, Calculator as CalculatorIcon, RotateCcw, Sprout, TrendingUp, Database, Lightbulb, BarChart3 } from "lucide-react";
import { PREDEFINED_FRUITS, PREDEFINED_VARIANTS, PREDEFINED_MUTATIONS, MUTATION_CONFLICTS, type Fruit, type Mutation, type Variant, type CalculationResult } from "@shared/schema";

export default function Calculator() {
  const [selectedFruitId, setSelectedFruitId] = useState<string>("");
  const [customFruit, setCustomFruit] = useState<{ name: string; baseValue: number }>({ name: "", baseValue: 0 });
  const [selectedVariantId, setSelectedVariantId] = useState<string>("normal");
  const [mutations, setMutations] = useState<Mutation[]>([{ name: "", multiplier: 1 }]);
  const [calculationResult, setCalculationResult] = useState<CalculationResult>({
    baseValue: 0,
    mutations: [],
    mutationTotal: 1,
    variantMultiplier: 1,
    finalValue: 0,
    valueIncrease: 0,
  });

  const getCurrentBaseValue = useCallback(() => {
    if (selectedFruitId === "custom") {
      return customFruit.baseValue;
    } else if (selectedFruitId) {
      const fruit = PREDEFINED_FRUITS.find(f => f.id === selectedFruitId);
      return fruit?.baseValue || 0;
    }
    return 0;
  }, [selectedFruitId, customFruit.baseValue]);

  const getCurrentVariant = useCallback(() => {
    return PREDEFINED_VARIANTS.find(v => v.id === selectedVariantId) || PREDEFINED_VARIANTS[0];
  }, [selectedVariantId]);

  const calculateValue = useCallback(() => {
    const baseValue = getCurrentBaseValue();
    const validMutations = mutations.filter(m => m.name.trim() && m.multiplier > 0);
    const currentVariant = getCurrentVariant();
    
    // Calculate mutation total (sum of multipliers, matching user's example: 100 + 10 + 2)
    const mutationSum = validMutations.reduce((acc, mutation) => acc + mutation.multiplier, 0);
    const mutationTotal = mutationSum > 0 ? mutationSum : 1; // Default to 1 if no mutations
    
    // Apply variant multiplier: variant * (sum of mutations or 1 if no mutations)
    // With mutations: 50 * (100 + 10 + 2) = 50 * 112 = 5600
    // Without mutations: 50 * 1 = 50
    const variantMultiplier = currentVariant.multiplier;
    const effectiveMutationMultiplier = variantMultiplier * mutationTotal;
    
    // Final calculation: base value * (variant * mutation sum)
    // With mutations: 200,000 * (50 * 112) = 200,000 * 5600 = 1,120,000,000
    // Without mutations: 200,000 * (50 * 1) = 200,000 * 50 = 10,000,000
    const finalValue = Math.round(baseValue * effectiveMutationMultiplier);
    const valueIncrease = effectiveMutationMultiplier > 1 ? ((effectiveMutationMultiplier - 1) * 100) : 0;

    setCalculationResult({
      baseValue,
      mutations: validMutations,
      variant: currentVariant,
      mutationTotal,
      variantMultiplier,
      finalValue,
      valueIncrease,
    });
  }, [getCurrentBaseValue, mutations, getCurrentVariant]);

  useEffect(() => {
    calculateValue();
  }, [calculateValue]);

  const handleFruitChange = (value: string) => {
    setSelectedFruitId(value);
    if (value !== "custom") {
      setCustomFruit({ name: "", baseValue: 0 });
    }
  };

  const addMutation = () => {
    setMutations([...mutations, { name: "", multiplier: 1 }]);
  };

  const checkMutationConflicts = (newMutation: Mutation, existingMutations: Mutation[]): string[] => {
    const conflicts: string[] = [];
    const conflictRules = MUTATION_CONFLICTS[newMutation.name] || [];
    
    existingMutations.forEach(existing => {
      if (conflictRules.includes(existing.name)) {
        conflicts.push(existing.name);
      }
    });
    
    return conflicts;
  };

  const addPresetMutation = (preset: Mutation) => {
    const conflicts = checkMutationConflicts(preset, mutations);
    if (conflicts.length > 0) {
      alert(`Cannot add ${preset.name} because it conflicts with: ${conflicts.join(', ')}`);
      return;
    }
    setMutations([...mutations, { ...preset }]);
  };

  const removeMutation = (index: number) => {
    setMutations(mutations.filter((_, i) => i !== index));
  };

  const updateMutation = (index: number, field: keyof Mutation, value: string | number) => {
    const updatedMutations = mutations.map((mutation, i) => 
      i === index ? { ...mutation, [field]: value } : mutation
    );
    
    // Check for conflicts when updating mutation name
    if (field === 'name' && typeof value === 'string' && value.trim()) {
      const newMutation = { name: value.trim(), multiplier: mutations[index].multiplier };
      const otherMutations = updatedMutations.filter((_, i) => i !== index);
      const conflicts = checkMutationConflicts(newMutation, otherMutations);
      
      if (conflicts.length > 0) {
        alert(`Cannot use ${value} because it conflicts with: ${conflicts.join(', ')}`);
        return;
      }
    }
    
    setMutations(updatedMutations);
  };

  const resetCalculator = () => {
    setSelectedFruitId("");
    setCustomFruit({ name: "", baseValue: 0 });
    setSelectedVariantId("normal");
    setMutations([{ name: "", multiplier: 1 }]);
  };

  const getCurrentFruitName = () => {
    if (selectedFruitId === "custom") {
      return customFruit.name || "Custom Fruit";
    } else if (selectedFruitId) {
      const fruit = PREDEFINED_FRUITS.find(f => f.id === selectedFruitId);
      return fruit?.name || "";
    }
    return "";
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Sprout className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Grow A Garden</h1>
              <p className="text-sm text-gray-600">Item Value Calculator</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calculator Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <CalculatorIcon className="text-primary mr-3" />
                  Item Value Calculator
                </h2>

                {/* Fruit Selection */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Select Fruit</label>
                  <Select value={selectedFruitId} onValueChange={handleFruitChange} data-testid="select-fruit">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose a fruit..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none" data-testid="option-none">Choose a fruit...</SelectItem>
                      {PREDEFINED_FRUITS.map((fruit) => (
                        <SelectItem key={fruit.id} value={fruit.id} data-testid={`option-${fruit.id}`}>
                          {fruit.name} - {fruit.baseValue.toLocaleString()}
                        </SelectItem>
                      ))}
                      <SelectItem value="custom" data-testid="option-custom">Custom Fruit...</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Custom Fruit Input */}
                {selectedFruitId === "custom" && (
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-3">Custom Fruit Details</label>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input
                        type="text"
                        placeholder="Fruit name"
                        value={customFruit.name}
                        onChange={(e) => setCustomFruit({ ...customFruit, name: e.target.value })}
                        data-testid="input-custom-fruit-name"
                      />
                      <Input
                        type="number"
                        placeholder="Base value"
                        value={customFruit.baseValue || ""}
                        onChange={(e) => setCustomFruit({ ...customFruit, baseValue: parseInt(e.target.value) || 0 })}
                        data-testid="input-custom-base-value"
                      />
                    </div>
                  </div>
                )}

                {/* Variant Selection */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Variant Type</label>
                  <Select value={selectedVariantId} onValueChange={setSelectedVariantId} data-testid="select-variant">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose a variant..." />
                    </SelectTrigger>
                    <SelectContent>
                      {PREDEFINED_VARIANTS.map((variant) => (
                        <SelectItem key={variant.id} value={variant.id} data-testid={`option-${variant.id}`}>
                          {variant.name} - {variant.multiplier}x multiplier
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Base Value Display */}
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Base Value</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <span className="text-lg font-semibold text-gray-900" data-testid="text-base-value">
                        {getCurrentBaseValue().toLocaleString()}
                      </span>
                      <span className="text-gray-600 ml-2">coins</span>
                    </div>
                  </div>
                </div>

                {/* Mutation Multipliers */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-sm font-medium text-gray-700">Mutation Multipliers</label>
                    <div className="flex gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={addMutation}
                        className="text-primary hover:text-primary/80"
                        data-testid="button-add-mutation"
                      >
                        <Plus className="mr-1 h-4 w-4" />
                        Add Custom
                      </Button>
                    </div>
                  </div>

                  {/* Preset Mutations */}
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">Quick Add Presets:</div>
                    <div className="flex flex-wrap gap-2">
                      {PREDEFINED_MUTATIONS.map((preset) => {
                        const hasConflict = checkMutationConflicts(preset, mutations).length > 0;
                        return (
                          <Button
                            key={preset.name}
                            variant="outline"
                            size="sm"
                            onClick={() => addPresetMutation(preset)}
                            className={`text-xs ${hasConflict ? 'opacity-50 cursor-not-allowed border-red-300 text-red-500' : ''}`}
                            disabled={hasConflict}
                            data-testid={`button-preset-${preset.name.toLowerCase()}`}
                            title={hasConflict ? `Conflicts with: ${checkMutationConflicts(preset, mutations).join(', ')}` : ''}
                          >
                            {preset.name} (×{preset.multiplier})
                            {hasConflict && ' ❌'}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {mutations.map((mutation, index) => (
                      <div key={index} className="mutation-row" data-testid={`mutation-row-${index}`}>
                        <div className="flex-1">
                          <Input
                            type="text"
                            placeholder="Mutation name (e.g., Shiny, Rare, Epic)"
                            value={mutation.name}
                            onChange={(e) => updateMutation(index, "name", e.target.value)}
                            data-testid={`input-mutation-name-${index}`}
                          />
                        </div>
                        <div className="w-32">
                          <Input
                            type="number"
                            step="0.1"
                            min="1"
                            placeholder="1.5"
                            value={mutation.multiplier || ""}
                            onChange={(e) => updateMutation(index, "multiplier", parseFloat(e.target.value) || 1)}
                            data-testid={`input-mutation-multiplier-${index}`}
                          />
                        </div>
                        <div className="text-gray-500 text-sm">×</div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMutation(index)}
                          className="text-red-500 hover:text-red-700"
                          disabled={mutations.length === 1}
                          data-testid={`button-remove-mutation-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-gray-500 mt-2 space-y-1">
                    <div>
                      <Lightbulb className="inline h-3 w-3 mr-1" />
                      Mutations are added together, then multiplied by variant. Formula: Base × (Variant × Sum of Mutations)
                    </div>
                    <div className="text-red-500 font-medium">
                      ⚠️ Conflicting mutations: Chilled/Frozen, Sandy/Wet, Clay/Wet, Clay/Sandy, Twisted/Tempestuous
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Button 
                    onClick={calculateValue}
                    className="bg-primary hover:bg-primary/90"
                    data-testid="button-calculate"
                  >
                    <CalculatorIcon className="mr-2 h-4 w-4" />
                    Calculate Value
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={resetCalculator}
                    data-testid="button-reset"
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-1">
            {/* Results Display */}
            <Card className="shadow-sm mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="text-secondary mr-3" />
                  Calculation Results
                </h3>

                {/* Final Value */}
                <div className="text-center mb-6 p-4 calculator-gradient rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Final Item Value</div>
                  <div className="text-3xl font-bold text-gray-900" data-testid="text-final-value">
                    {calculationResult.finalValue.toLocaleString()}
                  </div>
                  <div className="text-gray-600">coins</div>
                </div>

                {/* Calculation Breakdown */}
                <div className="space-y-3" data-testid="calculation-breakdown">
                  {calculationResult.baseValue === 0 ? (
                    <div className="text-sm text-gray-500 text-center">
                      Select a fruit and add mutations to see calculation
                    </div>
                  ) : (
                    <div className="text-sm space-y-2">
                      <div className="flex justify-between py-1 border-b border-gray-100">
                        <span className="text-gray-600">Base Value:</span>
                        <span className="font-medium">{calculationResult.baseValue.toLocaleString()}</span>
                      </div>
                      
                      {calculationResult.mutations.map((mutation, index) => (
                        <div key={index} className="flex justify-between py-1">
                          <span className="text-gray-600">{mutation.name}:</span>
                          <span className="text-secondary">×{mutation.multiplier}</span>
                        </div>
                      ))}
                      
                      {calculationResult.variant && (
                        <div className="flex justify-between py-1">
                          <span className="text-gray-600">Variant ({calculationResult.variant.name}):</span>
                          <span className="text-primary">×{calculationResult.variantMultiplier}</span>
                        </div>
                      )}
                      
                      {calculationResult.mutations.length > 0 && (
                        <>
                          <div className="flex justify-between py-1">
                            <span className="text-gray-600">Mutations Sum:</span>
                            <span className="text-secondary">{calculationResult.mutationTotal}</span>
                          </div>
                          <div className="flex justify-between py-2 border-t border-gray-200 font-medium">
                            <span>Total Multiplier:</span>
                            <span className="text-primary">×{(calculationResult.mutationTotal * calculationResult.variantMultiplier).toLocaleString()}</span>
                          </div>
                        </>
                      )}
                      
                      <div className="flex justify-between py-2 bg-gray-50 px-3 rounded font-semibold">
                        <span>Final Value:</span>
                        <span className="text-lg">{calculationResult.finalValue.toLocaleString()}</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="shadow-sm mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="text-accent mr-3" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Mutation Sum:</span>
                    <span className="font-medium" data-testid="text-mutation-sum">
                      {calculationResult.mutationTotal}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Variant Multiplier:</span>
                    <span className="font-medium text-primary" data-testid="text-variant-multiplier">
                      {calculationResult.variantMultiplier}×
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Multiplier:</span>
                    <span className="font-medium text-secondary" data-testid="text-total-multiplier">
                      {(calculationResult.mutationTotal * calculationResult.variantMultiplier).toLocaleString()}×
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Active Mutations:</span>
                    <span className="font-medium" data-testid="text-active-mutations">
                      {calculationResult.mutations.length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mutations Database */}
            <Card className="shadow-sm mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Database className="text-green-500 mr-3" />
                  Mutation Types
                </h3>
                <div className="space-y-2 text-sm">
                  {PREDEFINED_MUTATIONS.sort((a, b) => b.multiplier - a.multiplier).map((mutation) => (
                    <div key={mutation.name} className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <span className="text-gray-700">{mutation.name}</span>
                      <span className="font-medium text-secondary">×{mutation.multiplier}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Variant Database */}
            <Card className="shadow-sm mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Database className="text-purple-500 mr-3" />
                  Variant Types
                </h3>
                <div className="space-y-2 text-sm">
                  {PREDEFINED_VARIANTS.map((variant) => (
                    <div key={variant.id} className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <span className="text-gray-700">{variant.name}</span>
                      <span className="font-medium text-primary">{variant.multiplier}x</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Fruit Database */}
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Database className="text-purple-500 mr-3" />
                  Fruit Database
                </h3>
                <div className="space-y-2 text-sm">
                  {PREDEFINED_FRUITS.sort((a, b) => b.baseValue - a.baseValue).map((fruit) => (
                    <div key={fruit.id} className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <span className="text-gray-700">{fruit.name}</span>
                      <span className="font-medium">{fruit.baseValue.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Usage Tips */}
        <Card className="mt-8 usage-tips">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center">
              <Lightbulb className="text-blue-600 mr-3" />
              Usage Tips
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Select your fruit from the dropdown or add a custom one</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Add mutation multipliers (e.g., Shiny = 1.5×, Rare = 2.0×)</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Calculations update automatically as you type</span>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>Use the reset button to start fresh calculations</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
