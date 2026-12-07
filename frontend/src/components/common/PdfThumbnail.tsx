import React, { useEffect, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { API_BASE_URL } from '../../services/api';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

// Cache rendered page-1 PNG data URLs per certificationId + URL to avoid re-fetching/re-rendering
const thumbnailCache = new Map<string, string>();

export function getCertificationPdfEndpoint(certId: string): string {
  return `${API_BASE_URL}/certifications/${certId}/pdf`;
}

export function getCertificationThumbnailEndpoint(certId: string): string {
  return `${API_BASE_URL}/certifications/${certId}/thumbnail`;
}

interface PdfThumbnailProps {
  certId: string;
  certificateUrl?: string | null;
  alt: string;
  className?: string;
  fallback?: React.ReactNode;
}

export const PdfThumbnail: React.FC<PdfThumbnailProps> = ({
  certId,
  certificateUrl,
  alt,
  className = 'w-full h-full object-cover object-top',
  fallback = null,
}) => {
  const cacheKey = `${certId}:${certificateUrl || ''}`;
  const [imgSrc, setImgSrc] = useState<string | null>(() => thumbnailCache.get(cacheKey) || null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(() =>
    thumbnailCache.has(cacheKey) ? 'ready' : 'loading'
  );

  useEffect(() => {
    const cached = thumbnailCache.get(cacheKey);
    if (cached) {
      setImgSrc(cached);
      setStatus('ready');
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    const renderFirstPage = async () => {
      setStatus('loading');
      try {
        const res = await fetch(getCertificationPdfEndpoint(certId), {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const buffer = await res.arrayBuffer();
        const loadingTask = pdfjsLib.getDocument({ data: buffer });
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);

        const baseViewport = page.getViewport({ scale: 1 });
        const scale = Math.min(2, Math.max(1, 900 / baseViewport.width));
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        const canvasContext = canvas.getContext('2d');
        if (!canvasContext) throw new Error('Canvas 2D context unavailable');

        await page.render({ canvas, canvasContext, viewport }).promise;
        const dataUrl = canvas.toDataURL('image/png');

        thumbnailCache.set(cacheKey, dataUrl);
        if (!cancelled) {
          setImgSrc(dataUrl);
          setStatus('ready');
        }
      } catch (err: any) {
        if (!cancelled && err?.name !== 'AbortError') {
          setStatus('error');
        }
      }
    };

    renderFirstPage();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [certId, cacheKey]);

  if (status === 'ready' && imgSrc) {
    return <img src={imgSrc} alt={alt} className={className} />;
  }

  if (status === 'error') {
    return <>{fallback}</>;
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 animate-pulse">
      <span className="text-[11px] font-mono text-slate-400">Loading preview...</span>
    </div>
  );
};
