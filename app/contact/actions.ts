'use server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

/* 문의 폼 제출 결과 타입 */
export type ContactFormState = {
  success: boolean
  message: string
} | null

/* 문의 폼 Server Action */
export async function submitContact(
  prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  /* 폼 데이터 파싱 */
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const inquiryType = formData.get('inquiryType') as string
  const budget = formData.get('budget') as string
  const message = formData.get('message') as string

  /* 필수 필드 유효성 검사 */
  if (!name?.trim()) {
    return { success: false, message: '이름을 입력해 주세요.' }
  }
  if (!email?.trim() || !email.includes('@')) {
    return { success: false, message: '올바른 이메일 주소를 입력해 주세요.' }
  }
  if (!message?.trim()) {
    return { success: false, message: '문의 내용을 입력해 주세요.' }
  }

  try {
    /* Resend로 이메일 발송 */
    await resend.emails.send({
      from: 'THE EDIT 문의 <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL ?? 'your@email.com'],
      subject: `[THE EDIT 문의] ${inquiryType} — ${name}`,
      html: `
        <h2>새로운 문의가 도착했습니다</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr>
            <td style="padding: 8px; border: 1px solid #d2d2d7; background: #f5f5f7; width: 100px;"><strong>이름</strong></td>
            <td style="padding: 8px; border: 1px solid #d2d2d7;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #d2d2d7; background: #f5f5f7;"><strong>이메일</strong></td>
            <td style="padding: 8px; border: 1px solid #d2d2d7;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #d2d2d7; background: #f5f5f7;"><strong>문의 유형</strong></td>
            <td style="padding: 8px; border: 1px solid #d2d2d7;">${inquiryType}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #d2d2d7; background: #f5f5f7;"><strong>예산</strong></td>
            <td style="padding: 8px; border: 1px solid #d2d2d7;">${budget || '미입력'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #d2d2d7; background: #f5f5f7;"><strong>내용</strong></td>
            <td style="padding: 8px; border: 1px solid #d2d2d7; white-space: pre-line;">${message}</td>
          </tr>
        </table>
      `,
    })

    return { success: true, message: '문의가 성공적으로 접수됐습니다. 빠른 시일 내에 연락드리겠습니다.' }
  } catch (error) {
    console.error('이메일 발송 실패:', error)
    return { success: false, message: '문의 전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' }
  }
}
