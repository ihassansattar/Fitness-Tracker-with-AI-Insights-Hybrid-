'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Sparkles } from 'lucide-react';
import { AITip } from '@/lib/types';

interface AITipDisplayProps {
  tip: AITip | null;
}

export function AITipDisplay({ tip }: AITipDisplayProps) {
  if (!tip) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex items-center justify-center py-8">
          <div className="text-center text-muted-foreground">
            <Lightbulb className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>Complete a workout to get personalized AI tips!</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getCategoryColor = (category: AITip['category']) => {
    const colors = {
      hydration: 'bg-blue-100 text-blue-800 border-blue-200',
      recovery: 'bg-green-100 text-green-800 border-green-200',
      form: 'bg-purple-100 text-purple-800 border-purple-200',
      nutrition: 'bg-orange-100 text-orange-800 border-orange-200',
      motivation: 'bg-pink-100 text-pink-800 border-pink-200',
      safety: 'bg-red-100 text-red-800 border-red-200',
      progress: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    };
    return colors[category];
  };

  const getCategoryIcon = (category: AITip['category']) => {
    const icons = {
      hydration: '💧',
      recovery: '🛌',
      form: '📐',
      nutrition: '🥗',
      motivation: '💪',
      safety: '⚠️',
      progress: '📈',
    };
    return icons[category];
  };

  const getCategoryGradient = (category: AITip['category']) => {
    const gradients = {
      hydration: 'from-blue-50 to-cyan-50 border-blue-200',
      recovery: 'from-green-50 to-emerald-50 border-green-200',
      form: 'from-purple-50 to-violet-50 border-purple-200',
      nutrition: 'from-orange-50 to-amber-50 border-orange-200',
      motivation: 'from-pink-50 to-rose-50 border-pink-200',
      safety: 'from-red-50 to-pink-50 border-red-200',
      progress: 'from-emerald-50 to-teal-50 border-emerald-200',
    };
    return gradients[category];
  };

  const getCategoryTextColor = (category: AITip['category']) => {
    const colors = {
      hydration: 'text-blue-900',
      recovery: 'text-green-900',
      form: 'text-purple-900',
      nutrition: 'text-orange-900',
      motivation: 'text-pink-900',
      safety: 'text-red-900',
      progress: 'text-emerald-900',
    };
    return colors[category];
  };

  const getCategoryAccentColor = (category: AITip['category']) => {
    const colors = {
      hydration: 'text-blue-600',
      recovery: 'text-green-600',
      form: 'text-purple-600',
      nutrition: 'text-orange-600',
      motivation: 'text-pink-600',
      safety: 'text-red-600',
      progress: 'text-emerald-600',
    };
    return colors[category];
  };

  return (
    <Card className={`bg-gradient-to-br ${getCategoryGradient(tip.category)} shadow-sm hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className={`h-5 w-5 ${getCategoryAccentColor(tip.category)}`} />
            <CardTitle className={`text-lg ${getCategoryTextColor(tip.category)}`}>
              AI Fitness Tip
            </CardTitle>
          </div>
          <Badge className={getCategoryColor(tip.category)}>
            <span className="mr-1">{getCategoryIcon(tip.category)}</span>
            {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className={`${getCategoryTextColor(tip.category)} leading-relaxed font-medium`}>
          {tip.tip}
        </p>
        <div className="flex items-center justify-between mt-4">
          <p className={`text-xs ${getCategoryAccentColor(tip.category)}`}>
            Generated {tip.createdAt.toLocaleString()}
          </p>
          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full bg-current opacity-60 ${getCategoryAccentColor(tip.category)}`} />
            <span className={`text-xs font-medium ${getCategoryAccentColor(tip.category)}`}>
              Personalized
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}