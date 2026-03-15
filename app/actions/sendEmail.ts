"use server";

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendApplicationEmail(formData: {
  fullName: string;
  university: string;
  category: string;
  reason: string;
}) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Fundedubridge <onboarding@resend.dev>',
      to: ['obenggyanp@gmail.com'], // The email where you want to receive requests
      subject: `New Laptop Request: ${formData.fullName}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #0F172A;">
          <h2 style="border-bottom: 1px solid #E2E8F0; padding-bottom: 10px;">New Laptop Application</h2>
          <p><strong>Applicant:</strong> ${formData.fullName}</p>
          <p><strong>University:</strong> ${formData.university}</p>
          <p><strong>Request Type:</strong> ${formData.category}</p>
          <div style="background: #F8FAFC; padding: 15px; border-radius: 5px; margin-top: 20px;">
            <p style="font-size: 14px; font-weight: bold; margin-bottom: 5px;">Statement of Need:</p>
            <p style="font-size: 14px; line-height: 1.6;">${formData.reason}</p>
          </div>
        </div>
      `,
    });

    if (error) return { success: false, error };
    return { success: true };
  } catch (err) {
    return { success: false, error: err };
  }
}