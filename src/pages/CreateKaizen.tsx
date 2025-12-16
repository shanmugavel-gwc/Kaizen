import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Upload, ArrowRight, Save, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const steps = [
  { id: 1, name: 'Identification', description: 'Problem & baseline' },
  { id: 2, name: 'Ideas & Plan', description: 'Solutions & actions' },
  { id: 3, name: 'Implementation', description: 'Execute actions' },
  { id: 4, name: 'Review', description: 'Verify results' },
  { id: 5, name: 'Standardization', description: 'Document & train' },
];

export default function CreateKaizen() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    plant: '',
    line: '',
    machine: '',
    category: '',
    description: '',
    baselineKPIs: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveDraft = () => {
    toast.success('Kaizen saved as draft');
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      toast.success(`Step ${currentStep} completed`);
    } else {
      toast.success('Kaizen created successfully!');
      navigate('/board');
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Create New Kaizen</h1>
          <p className="text-muted-foreground">Document and track your improvement initiative</p>
        </div>

        {/* Progress Steps */}
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      'h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium transition-all',
                      currentStep > step.id
                        ? 'bg-success text-success-foreground'
                        : currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground'
                    )}
                  >
                    {currentStep > step.id ? <Check className="h-5 w-5" /> : step.id}
                  </div>
                  <div className="mt-2 text-center hidden sm:block">
                    <p className={cn(
                      'text-sm font-medium',
                      currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                    )}>
                      {step.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'h-0.5 w-8 sm:w-16 lg:w-24 mx-2',
                      currentStep > step.id ? 'bg-success' : 'bg-secondary'
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="glass-card p-6">
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-lg font-semibold">Step 1: Identification</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="plant">Plant</Label>
                  <Select value={formData.plant} onValueChange={(v) => handleChange('plant', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select plant" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plant-a">Plant A</SelectItem>
                      <SelectItem value="plant-b">Plant B</SelectItem>
                      <SelectItem value="plant-c">Plant C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="line">Line</Label>
                  <Select value={formData.line} onValueChange={(v) => handleChange('line', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select line" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="line-1">Line 1</SelectItem>
                      <SelectItem value="line-2">Line 2</SelectItem>
                      <SelectItem value="line-3">Line 3</SelectItem>
                      <SelectItem value="line-4">Line 4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="machine">Machine / Process</Label>
                  <Input
                    id="machine"
                    placeholder="e.g., CNC Machine 01"
                    value={formData.machine}
                    onChange={(e) => handleChange('machine', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(v) => handleChange('category', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quality">Quality</SelectItem>
                      <SelectItem value="downtime">Downtime</SelectItem>
                      <SelectItem value="delay">Delay</SelectItem>
                      <SelectItem value="safety">Safety</SelectItem>
                      <SelectItem value="cost">Cost</SelectItem>
                      <SelectItem value="energy">Energy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Problem Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the problem you want to address..."
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="baseline">Baseline KPIs</Label>
                <Textarea
                  id="baseline"
                  placeholder="Current cycle time: 45s&#10;Defect rate: 2.5%&#10;OEE: 72%"
                  value={formData.baselineKPIs}
                  onChange={(e) => handleChange('baselineKPIs', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Photo / Video Evidence</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Drag and drop files here, or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supports: JPG, PNG, MP4 (max 50MB)
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-lg font-semibold">Step 2: Ideas & Planning</h2>
              <p className="text-muted-foreground">Add improvement ideas and score them using Impact vs Effort matrix.</p>
              
              <div className="glass-card p-4 border-dashed border-2">
                <p className="text-center text-muted-foreground">
                  Ideas and planning interface will be available here
                </p>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-lg font-semibold">Step 3: Implementation</h2>
              <p className="text-muted-foreground">Track action items and upload evidence.</p>
              
              <div className="glass-card p-4 border-dashed border-2">
                <p className="text-center text-muted-foreground">
                  Action plan and implementation tracking will be available here
                </p>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-lg font-semibold">Step 4: Review & Results</h2>
              <p className="text-muted-foreground">Compare before/after KPIs and submit for verification.</p>
              
              <div className="glass-card p-4 border-dashed border-2">
                <p className="text-center text-muted-foreground">
                  KPI comparison and review interface will be available here
                </p>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-lg font-semibold">Step 5: Standardization</h2>
              <p className="text-muted-foreground">Document the improvement and create standard work.</p>
              
              <div className="glass-card p-4 border-dashed border-2">
                <p className="text-center text-muted-foreground">
                  SOP creation and training acknowledgment will be available here
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button variant="outline" onClick={handleSaveDraft}>
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <div className="flex gap-3">
              {currentStep > 1 && (
                <Button variant="ghost" onClick={() => setCurrentStep(currentStep - 1)}>
                  Back
                </Button>
              )}
              <Button onClick={handleNext}>
                {currentStep === 5 ? 'Complete' : 'Next'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
