import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, question } = await req.json();

    if (!name || !email || !question) {
      return NextResponse.json(
        { error: "Все поля обязательны" },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Сайт" <${process.env.SMTP_USER}>`,
      to: process.env.NEXT_PUBLIC_CONTACT_EMAIL, // письмо себе
      subject: "Новый вопрос с сайта",
      html: `
        <h2>Новый вопрос</h2>
        <p><strong>Имя:</strong> ${name}</p>
        <p><strong>Контакт:</strong> ${email}</p>
        <p><strong>Вопрос:</strong></p>
        <p>${question}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("SEND QUESTION ERROR:", error);

    return NextResponse.json(
      { error: "Ошибка отправки письма" },
      { status: 500 },
    );
  }
}
