'use server';

import { headers } from 'next/headers';
import { z } from 'zod';
import { getFirebaseAdminDb } from '@/lib/firebase-admin';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(160).optional().default(''),
  service: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(4000),
});

export type ContactActionResult = {
  ok: boolean;
  message: string;
};

export async function submitContactForm(input: unknown): Promise<ContactActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: 'Please provide valid form details.' };
  }

  try {
    const db = getFirebaseAdminDb();
    const requestHeaders = await headers();
    const userAgent = requestHeaders.get('user-agent') ?? 'unknown';
    const forwardedFor = requestHeaders.get('x-forwarded-for') ?? 'unknown';
    const ip = forwardedFor.split(',')[0]?.trim() || 'unknown';

    await db.collection('contact_submissions').add({
      ...parsed.data,
      createdAt: new Date().toISOString(),
      metadata: {
        userAgent,
        ip,
      },
      source: 'website_contact_form',
    });

    return { ok: true, message: 'Message sent successfully! We will get back to you soon.' };
  } catch (error) {
    console.error('Failed to store contact submission', error);
    return { ok: false, message: 'Something went wrong while sending your message. Please try again.' };
  }
}
