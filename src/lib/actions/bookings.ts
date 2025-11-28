'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const BookingSchema = z.object({
  serviceType: z.enum(['Đưa đón sân bay', 'Thuê xe riêng', 'Tour riêng', 'Khác']),
  name: z.string().min(2, 'Vui lòng nhập họ tên'),
  phone: z.string().min(9, 'Vui lòng nhập số điện thoại hợp lệ'),
  contactMethod: z.enum(['Gọi', 'Zalo', 'WhatsApp']).optional(),
  pickupDate: z.string().optional(),
  pickupTime: z.string().optional(),
  numAdults: z.number().optional(),
  numChildren: z.number().optional(),
  pickupLocation: z.string().optional(),
  dropoffLocation: z.string().optional(),
  notes: z.string().optional(),
});

type State = {
  errors?: {
    [key: string]: string[] | undefined;
  };
  message?: string | null;
  success: boolean;
};

export async function createBooking(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = BookingSchema.safeParse({
    serviceType: formData.get('serviceType'),
    name: formData.get('name'),
    phone: formData.get('phone'),
    contactMethod: formData.get('contactMethod'),
    pickupDate: formData.get('pickupDate'),
    pickupTime: formData.get('pickupTime'),
    numAdults: formData.get('numAdults') ? parseInt(formData.get('numAdults') as string) : undefined,
    numChildren: formData.get('numChildren') ? parseInt(formData.get('numChildren') as string) : undefined,
    pickupLocation: formData.get('pickupLocation'),
    dropoffLocation: formData.get('dropoffLocation'),
    notes: formData.get('notes'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Thông tin không hợp lệ. Vui lòng kiểm tra lại.',
      success: false,
    };
  }

  try {
    await addDoc(collection(db, 'bookings'), {
      ...validatedFields.data,
      createdAt: serverTimestamp(),
    });

    return {
      message: 'Gửi thông tin thành công! Anh Nhân sẽ liên hệ lại sớm.',
      success: true,
    };
  } catch (error) {
    console.error('Error creating booking:', error);
    return {
      message: 'Đã có lỗi xảy ra. Vui lòng thử lại.',
      success: false,
    };
  }
}
