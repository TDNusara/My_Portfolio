import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

export const getCertifications = async (req: Request, res: Response): Promise<void> => {
  try {
    const certifications = await prisma.certification.findMany({
      orderBy: [{ displayOrder: 'asc' }, { issueDate: 'desc' }],
    });
    ApiResponse.success(res, certifications, 'Certifications retrieved successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const createCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      name,
      issuingOrg,
      issueDate,
      expiryDate,
      credentialId,
      credentialUrl,
      certificateUrl,
      displayOrder,
    } = req.body;

    const certification = await prisma.certification.create({
      data: {
        name,
        issuingOrg,
        issueDate: new Date(issueDate),
        expiryDate: expiryDate ? new Date(expiryDate) : null,
        credentialId: credentialId || null,
        credentialUrl: credentialUrl || null,
        certificateUrl: certificateUrl || null,
        displayOrder: displayOrder !== undefined ? Number(displayOrder) : 0,
      },
    });

    ApiResponse.created(res, certification, 'Certification created successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const updateCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.certification.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Certification not found');
      return;
    }

    const data: any = { ...req.body };
    if (data.issueDate) data.issueDate = new Date(data.issueDate);
    if (data.expiryDate !== undefined) data.expiryDate = data.expiryDate ? new Date(data.expiryDate) : null;
    if (data.displayOrder !== undefined) data.displayOrder = Number(data.displayOrder);

    const updated = await prisma.certification.update({
      where: { id },
      data,
    });

    ApiResponse.success(res, updated, 'Certification updated successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};

export const deleteCertification = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await prisma.certification.findUnique({ where: { id } });
    if (!existing) {
      ApiResponse.notFound(res, 'Certification not found');
      return;
    }

    await prisma.certification.delete({ where: { id } });
    ApiResponse.success(res, null, 'Certification deleted successfully');
  } catch (error: any) {
    ApiResponse.error(res, error.message);
  }
};
