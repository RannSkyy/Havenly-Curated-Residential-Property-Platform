import { NextRequest, NextResponse } from 'next/server';
import { ContactFormInput, validateContactForm } from '@/lib/havenly';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactFormInput>;
    const payload: ContactFormInput = {
      fullName: typeof body.fullName === 'string' ? body.fullName : '',
      email: typeof body.email === 'string' ? body.email : '',
      inquiryType: typeof body.inquiryType === 'string' ? body.inquiryType : '',
      residenceInterest:
        typeof body.residenceInterest === 'string' ? body.residenceInterest : '',
      preferredDate:
        typeof body.preferredDate === 'string' ? body.preferredDate : '',
      message: typeof body.message === 'string' ? body.message : '',
    };

    const validation = validateContactForm(payload);
    if (!validation.valid) {
      return NextResponse.json(
        { ok: false, errors: validation.errors },
        { status: 400 }
      );
    }

    const referenceCode = `HVN-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceCode,
      receivedAt: new Date().toISOString(),
      summary: {
        fullName: payload.fullName.trim(),
        email: payload.email.trim(),
        inquiryType: payload.inquiryType.trim(),
        residenceInterest: payload.residenceInterest.trim() || 'General Portfolio',
        preferredDate: payload.preferredDate.trim() || 'Flexible',
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process request payload.' },
      { status: 400 }
    );
  }
}
