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
      hydration: 'bg-orange-100 text-orange-800 border-orange-200',
      recovery: 'bg-orange-100 text-orange-800 border-orange-200',
      form: 'bg-orange-100 text-orange-800 border-orange-200',
      nutrition: 'bg-orange-100 text-orange-800 border-orange-200',
      motivation: 'bg-orange-100 text-orange-800 border-orange-200',
      safety: 'bg-orange-100 text-orange-800 border-orange-200',
      progress: 'bg-orange-100 text-orange-800 border-orange-200',
    } as const;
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
    } as const;
    return icons[category];
  };

  const getCategoryBackground = (category: AITip['category']) => {
    const backgrounds = {
      hydration: 'bg-orange-50 border-orange-200',
      recovery: 'bg-orange-50 border-orange-200',
      form: 'bg-orange-50 border-orange-200',
      nutrition: 'bg-orange-50 border-orange-200',
      motivation: 'bg-orange-50 border-orange-200',
      safety: 'bg-orange-50 border-orange-200',
      progress: 'bg-orange-50 border-orange-200',
    } as const;
    return backgrounds[category];
  };

  const getCategoryTextColor = (category: AITip['category']) => {
    const colors = {
      hydration: 'text-orange-900',
      recovery: 'text-orange-900',
      form: 'text-orange-900',
      nutrition: 'text-orange-900',
      motivation: 'text-orange-900',
      safety: 'text-orange-900',
      progress: 'text-orange-900',
    } as const;
    return colors[category];
  };

  const getCategoryAccentColor = (category: AITip['category']) => {
    const colors = {
      hydration: 'text-orange-600',
      recovery: 'text-orange-600',
      form: 'text-orange-600',
      nutrition: 'text-orange-600',
      motivation: 'text-orange-600',
      safety: 'text-orange-600',
      progress: 'text-orange-600',
    } as const;
    return colors[category];
  };

  return (
    <Card className={`${getCategoryBackground(tip.category)} shadow-sm hover:shadow-md transition-shadow`}>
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