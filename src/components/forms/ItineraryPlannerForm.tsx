'use client';

import { useState } from 'react';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generatePersonalizedItinerary } from '@/ai/flows/personalized-itinerary-recommendations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';

const FormSchema = z.object({
  interests: z.string().min(1, 'Vui lòng nhập sở thích của bạn'),
  travelSeason: z.enum(['Mùa khô (Tháng 11 - Tháng 4)', 'Mùa mưa (Tháng 5 - Tháng 10)']),
  duration: z.enum(['Nửa ngày (4 tiếng)', 'Cả ngày (8 tiếng)', 'Nhiều ngày']),
  additionalPreferences: z.string().optional(),
});

type FormValues = z.infer<typeof FormSchema>;

export function ItineraryPlannerForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState('');
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setRecommendation('');
    setError('');
    try {
      const result = await generatePersonalizedItinerary({
        serviceType: 'Tour riêng',
        ...data,
      });
      setRecommendation(result.itineraryRecommendation);
    } catch (e) {
      console.error(e);
      setError('Đã có lỗi xảy ra khi tạo lịch trình. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-background p-8 rounded-lg shadow-lg border">
        <div className="space-y-2">
          <Label htmlFor="interests">Sở thích của bạn là gì?</Label>
          <Input id="interests" {...register('interests')} placeholder="VD: tắm biển, lặn ngắm san hô, ăn hải sản, check-in sống ảo..." />
          {errors.interests && <p className="text-sm text-destructive">{errors.interests.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="travelSeason">Bạn đi vào mùa nào?</Label>
                <Controller
                    name="travelSeason"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger id="travelSeason">
                            <SelectValue placeholder="Chọn mùa du lịch" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Mùa khô (Tháng 11 - Tháng 4)">Mùa khô (Tháng 11 - Tháng 4)</SelectItem>
                            <SelectItem value="Mùa mưa (Tháng 5 - Tháng 10)">Mùa mưa (Tháng 5 - Tháng 10)</SelectItem>
                        </SelectContent>
                        </Select>
                    )}
                />
                 {errors.travelSeason && <p className="text-sm text-destructive">{errors.travelSeason.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="duration">Thời gian mong muốn?</Label>
                <Controller
                    name="duration"
                    control={control}
                    render={({ field }) => (
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger id="duration">
                            <SelectValue placeholder="Chọn thời gian" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Nửa ngày (4 tiếng)">Nửa ngày (4 tiếng)</SelectItem>
                            <SelectItem value="Cả ngày (8 tiếng)">Cả ngày (8 tiếng)</SelectItem>
                            <SelectItem value="Nhiều ngày">Nhiều ngày</SelectItem>
                        </SelectContent>
                        </Select>
                    )}
                />
                {errors.duration && <p className="text-sm text-destructive">{errors.duration.message}</p>}
            </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="additionalPreferences">Yêu cầu thêm (không bắt buộc)</Label>
          <Textarea id="additionalPreferences" {...register('additionalPreferences')} placeholder="VD: đi cùng người lớn tuổi, không ăn cay, muốn chụp ảnh nhiều..." />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          {isLoading ? 'Đang tạo lịch trình...' : 'Gợi ý lịch trình cho tôi'}
        </Button>
      </form>

      {isLoading && (
        <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Trí tuệ nhân tạo đang phân tích yêu cầu của bạn...</p>
        </div>
      )}

      {error && (
        <Card className="mt-8 border-destructive bg-destructive/10">
            <CardContent className="p-4 text-center text-destructive">{error}</CardContent>
        </Card>
      )}

      {recommendation && (
        <div className="mt-8">
            <h3 className="text-2xl font-bold font-headline flex items-center gap-2">
                <Sparkles className="text-accent" />
                Lịch trình gợi ý dành cho bạn
            </h3>
            <Card className="mt-4 bg-primary/5">
                <CardContent className="p-6 prose max-w-none">
                    <div dangerouslySetInnerHTML={{ __html: recommendation.replace(/\n/g, '<br />') }} />
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
