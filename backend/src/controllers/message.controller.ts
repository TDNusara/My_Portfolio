import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ENV } from '../config/env';
import { ApiResponse } from '../utils/apiResponse';
import { sendContactNotificationEmail } from '../utils/email';

export const createMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { senderName, senderEmail, subject, message } = req.body;

    const contactMessage = await prisma.contactMessage.create({
      data: {
        senderName,
        senderEmail,
        subject,
        message,
      },
    });

    // Notify portfolio owner asynchronously so visitor form submission never blocks or fails on email delivery
    void (async () => {
      try {
        let recipientEmail = ENV.EMAIL.NOTIFY_TO;
        if (!recipientEmail) {
          const profile = await prisma.profile.findFirst({ select: { email: true } });
          recipientEmail = profile?.email || 'nusarabiz@gmail.com';
        }

        const result = await sendContactNotificationEmail({
          toEmail: recipientEmail,
          senderName,
          senderEmail,
          subject,
          message,
          createdAt: contactMessage.createdAt,
        });

        if (result.sent) {
          console.log(`📧 [Contact Alert] Sent to ${recipientEmail} via ${result.provider}`);
        } else {
          console.warn(`⚠️ [Contact Alert] ${result.reason}`);
        }
      } catch (notifyErr: any) {
        console.error('❌ [Contact Alert] Failed to send notification email:', notifyErr?.message || notifyErr);
      }
    })();

    ApiResponse.created(
      res,
      contactMessage,
      'Thank you for reaching out! Your message has been sent successfully.'
    );
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const getMessages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { isRead } = req.query;
    const whereClause: any = {};
    if (isRead !== undefined) {
      whereClause.isRead = isRead === 'true';
    }

    const messages = await prisma.contactMessage.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    ApiResponse.success(res, messages, 'Messages retrieved successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const markMessageAsRead = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { isRead = true } = req.body;

    const existing = await prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Message not found');
      return;
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { isRead: Boolean(isRead) },
    });

    ApiResponse.success(res, updated, 'Message status updated');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteMessage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Message not found');
      return;
    }

    await prisma.contactMessage.delete({ where: { id } });
    ApiResponse.success(res, null, 'Message deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
