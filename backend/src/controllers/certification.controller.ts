import { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import prisma from '../config/prisma';
import { ApiResponse } from '../utils/apiResponse';

const PDF_CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_PDF_BYTES = 15 * 1024 * 1024;
const pdfCache = new Map<string, { buffer: Buffer; expiresAt: number }>();
const thumbCache = new Map<string, { buffer: Buffer; contentType: string; expiresAt: number }>();

const DRIVE_FILE_REGEX =
  /(?:drive\.google\.com\/(?:file\/d\/|open\?.*?id=|uc\?.*?id=|thumbnail\?.*?id=))([a-zA-Z0-9_-]{10,})/i;

function extractGoogleDriveFileId(url: string): string | null {
  if (!/drive\.google\.com/i.test(url) || /\/drive\/folders\//i.test(url)) return null;
  const match = url.match(DRIVE_FILE_REGEX);
  return match?.[1] || null;
}

function isPrivateHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === 'localhost' || lower === '::1' || lower.endsWith('.local')) return true;
  if (/^127\./.test(lower) || /^10\./.test(lower) || /^192\.168\./.test(lower) || /^169\.254\./.test(lower)) {
    return true;
  }
  const m172 = lower.match(/^172\.(\d+)\./);
  if (m172 && Number(m172[1]) >= 16 && Number(m172[1]) <= 31) return true;
  return false;
}

function isPdfBuffer(buf: Buffer, contentType: string | null): boolean {
  if (contentType && contentType.toLowerCase().includes('application/pdf')) return true;
  return buf.length >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-';
}

export const getCertificationPdf = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const cert = await prisma.certification.findUnique({ where: { id } });

    if (!cert || !cert.certificateUrl) {
      ApiResponse.notFound(res, 'Certificate URL not found');
      return;
    }

    const cacheKey = `${cert.id}:${cert.certificateUrl}`;
    const cached = pdfCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'inline; filename="certificate.pdf"');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(cached.buffer);
      return;
    }

    let parsed: URL;
    try {
      parsed = new URL(cert.certificateUrl);
    } catch {
      ApiResponse.badRequest(res, 'Invalid certificate URL');
      return;
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      ApiResponse.badRequest(res, 'Unsupported certificate URL protocol');
      return;
    }

    let buffer: Buffer;

    // Serve local uploaded PDF directly if pointing to /uploads/ on this host
    if (parsed.pathname.startsWith('/uploads/') && isPrivateHost(parsed.hostname)) {
      const safeName = path.basename(parsed.pathname);
      const localPath = path.join(process.cwd(), 'uploads', safeName);
      if (!fs.existsSync(localPath)) {
        ApiResponse.notFound(res, 'Uploaded certificate file not found');
        return;
      }
      buffer = await fs.promises.readFile(localPath);
      if (!isPdfBuffer(buffer, safeName.toLowerCase().endsWith('.pdf') ? 'application/pdf' : null)) {
        ApiResponse.error(res, 'Certificate file is not a PDF', 415);
        return;
      }
    } else {
      if (isPrivateHost(parsed.hostname)) {
        ApiResponse.badRequest(res, 'Private certificate URLs are not permitted');
        return;
      }

      const driveFileId = extractGoogleDriveFileId(cert.certificateUrl);
      const targetUrl = driveFileId
        ? `https://drive.google.com/uc?export=download&id=${driveFileId}`
        : parsed.toString();

      const upstream = await fetch(targetUrl, {
        redirect: 'follow',
        signal: AbortSignal.timeout(12000),
        headers: {
          Accept: 'application/pdf,*/*',
          'User-Agent': 'NSR-Portfolio-Certificate-Preview/1.0',
        },
      });

      if (!upstream.ok) {
        ApiResponse.error(res, `Failed to fetch certificate PDF (${upstream.status})`, 502);
        return;
      }

      const contentLength = Number(upstream.headers.get('content-length') || '0');
      if (contentLength > MAX_PDF_BYTES) {
        ApiResponse.error(res, 'Certificate PDF exceeds maximum allowed size', 413);
        return;
      }

      const arrayBuf = await upstream.arrayBuffer();
      buffer = Buffer.from(arrayBuf);
      if (buffer.length > MAX_PDF_BYTES) {
        ApiResponse.error(res, 'Certificate PDF exceeds maximum allowed size', 413);
        return;
      }

      if (!isPdfBuffer(buffer, upstream.headers.get('content-type'))) {
        ApiResponse.error(res, 'Certificate URL did not return a PDF document', 415);
        return;
      }
    }

    if (pdfCache.size >= 20) {
      const oldestKey = pdfCache.keys().next().value;
      if (oldestKey) pdfCache.delete(oldestKey);
    }
    pdfCache.set(cacheKey, { buffer, expiresAt: Date.now() + PDF_CACHE_TTL_MS });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="certificate.pdf"');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buffer);
  } catch (error: any) {
    ApiResponse.error(res, error.message || 'Unable to load certificate PDF', 502);
  }
};

export const getCertificationThumbnail = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const cert = await prisma.certification.findUnique({ where: { id } });

    if (!cert || !cert.certificateUrl) {
      ApiResponse.notFound(res, 'Certificate URL not found');
      return;
    }

    const driveFileId = extractGoogleDriveFileId(cert.certificateUrl);
    if (!driveFileId) {
      ApiResponse.notFound(res, 'Thumbnail proxy only supports Google Drive file URLs');
      return;
    }

    const cacheKey = `${cert.id}:${driveFileId}`;
    const cached = thumbCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(cached.buffer);
      return;
    }

    const upstream = await fetch(`https://drive.google.com/thumbnail?id=${driveFileId}&sz=w1000`, {
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
      headers: {
        Accept: 'image/*,*/*',
        'User-Agent': 'NSR-Portfolio-Certificate-Preview/1.0',
      },
    });

    const contentType = upstream.headers.get('content-type') || '';
    if (!upstream.ok || !contentType.toLowerCase().startsWith('image/')) {
      ApiResponse.error(res, 'Unable to load Google Drive thumbnail image', 502);
      return;
    }

    const buffer = Buffer.from(await upstream.arrayBuffer());
    if (thumbCache.size >= 20) {
      const oldestKey = thumbCache.keys().next().value;
      if (oldestKey) thumbCache.delete(oldestKey);
    }
    thumbCache.set(cacheKey, { buffer, contentType, expiresAt: Date.now() + PDF_CACHE_TTL_MS });

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(buffer);
  } catch (error: any) {
    ApiResponse.error(res, error.message || 'Unable to load certificate thumbnail', 502);
  }
};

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
