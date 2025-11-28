'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { createBooking } from '@/lib/actions/bookings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type BookingFormProps = {
  variant?: 'simple' | 'full';
  defaultService?: 'Đưa đón sân bay' | 'Thuê xe riêng' | 'Tour riêng' | 'Khác';
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Đang gửi...' : 'Gửi yêu cầu'}
    </Button>
  );
}

export function BookingForm({ variant = 'full', defaultService = 'Đưa đón sân bay' }: BookingFormProps) {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useFormState(createBooking, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Thành công!',
        description: state.message,
      });
      // Optionally reset form here
    } else if (state.message && !state.success) {
      toast({
        variant: 'destructive',
        title: 'Có lỗi xảy ra',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch} className="space-y-6 bg-background p-8 rounded-lg shadow-lg border">
      <div className="space-y-2">
        <Label htmlFor="serviceType">Loại dịch vụ</Label>
        <Select name="serviceType" defaultValue={defaultService} required>
          <SelectTrigger id="serviceType">
            <SelectValue placeholder="Chọn loại dịch vụ" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Đưa đón sân bay">Đưa đón sân bay</SelectItem>
            <SelectItem value="Thuê xe riêng">Thuê xe riêng</SelectItem>
            <SelectItem value="Tour riêng">Tour riêng</SelectItem>
            <SelectItem value="Khác">Khác</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Họ và tên</Label>
        <Input id="name" name="name" placeholder="Nguyễn Văn A" required />
        {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Số điện thoại / Zalo</Label>
        <Input id="phone" name="phone" placeholder="0901234567" required />
        {state.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone[0]}</p>}
      </div>
      
      {variant === 'full' && (
        <>
          <div className="space-y-2">
            <Label htmlFor="contactMethod">Cách liên hệ tiện nhất</Label>
            <Select name="contactMethod" defaultValue="Zalo">
              <SelectTrigger id="contactMethod">
                <SelectValue placeholder="Chọn cách liên hệ" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Zalo">Zalo</SelectItem>
                <SelectItem value="Gọi">Gọi điện</SelectItem>
                <SelectItem value="WhatsApp">WhatsApp</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pickupDate">Ngày dự kiến</Label>
              <Input id="pickupDate" name="pickupDate" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pickupTime">Giờ dự kiến</Label>
              <Input id="pickupTime" name="pickupTime" type="time" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="numAdults">Số người lớn</Label>
              <Input id="numAdults" name="numAdults" type="number" min="1" placeholder="2" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="numChildren">Số trẻ em</Label>
              <Input id="numChildren" name="numChildren" type="number" min="0" placeholder="0" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="pickupLocation">Điểm đón</Label>
            <Input id="pickupLocation" name="pickupLocation" placeholder="Sân bay Phú Quốc, khách sạn..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="dropoffLocation">Điểm đến</Label>
            <Input id="dropoffLocation" name="dropoffLocation" placeholder="Khách sạn, VinWonders..." />
          </div>
        </>
      )}

      {variant === 'simple' && (
         <div className="space-y-2">
            <Label htmlFor="pickupDate">Ngày dự kiến</Label>
            <Input id="pickupDate" name="pickupDate" type="date" />
          </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="notes">Ghi chú thêm</Label>
        <Textarea id="notes" name="notes" placeholder="Ví dụ: chuyến bay VN123, cần ghế trẻ em..." />
      </div>

      <SubmitButton />
    </form>
  );
}
