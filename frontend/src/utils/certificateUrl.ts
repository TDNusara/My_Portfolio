export interface CertificateUrlInfo {
  kind: 'image' | 'pdf' | 'google-drive' | 'external';
  thumbnailUrl: string | null;
  previewEmbedUrl: string | null;
  openUrl: string;
  hostname: string | null;
  isGoogleDrive: boolean;
}

const DRIVE_FILE_REGEX =
  /(?:drive\.google\.com\/(?:file\/d\/|open\?.*?id=|uc\?.*?id=|thumbnail\?.*?id=))([a-zA-Z0-9_-]{10,})/i;
const IMAGE_EXT_REGEX = /\.(png|jpe?g|webp|gif|svg|avif|bmp)$/i;
const IMAGE_SEGMENT_REGEX = /\/(png|jpe?g|webp|gif|svg|avif|bmp)$/i;
const IMAGE_QUERY_REGEX = /[?&](?:format|type|ext)=(?:png|jpe?g|webp|gif|svg|avif|bmp)(?:&|$)/i;

function getHostname(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./i, '');
  } catch {
    return null;
  }
}

function isDirectImageUrl(url: string, cleanPath: string): boolean {
  if (/^data:image\//i.test(url)) return true;
  if (IMAGE_EXT_REGEX.test(cleanPath)) return true;
  if (IMAGE_SEGMENT_REGEX.test(cleanPath)) return true;
  if (IMAGE_QUERY_REGEX.test(url)) return true;
  if (/res\.cloudinary\.com\/[^/]+\/image\/upload\//i.test(url)) return true;
  if (/\/uploads\/[^?#]+$/i.test(cleanPath) && !cleanPath.endsWith('.pdf')) return true;
  return false;
}

export function getCertificateUrlInfo(rawUrl?: string | null): CertificateUrlInfo | null {
  if (!rawUrl) return null;
  const url = rawUrl.trim();
  if (!url) return null;

  const hostname = getHostname(url);
  const isDriveUrl = /drive\.google\.com/i.test(url);

  if (isDriveUrl) {
    if (/\/drive\/folders\//i.test(url)) {
      return {
        kind: 'external',
        thumbnailUrl: null,
        previewEmbedUrl: null,
        openUrl: url,
        hostname,
        isGoogleDrive: true,
      };
    }

    const match = url.match(DRIVE_FILE_REGEX);
    if (match?.[1]) {
      const fileId = match[1];
      return {
        kind: 'google-drive',
        thumbnailUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`,
        previewEmbedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
        openUrl: `https://drive.google.com/file/d/${fileId}/view`,
        hostname,
        isGoogleDrive: true,
      };
    }

    return {
      kind: 'external',
      thumbnailUrl: null,
      previewEmbedUrl: null,
      openUrl: url,
      hostname,
      isGoogleDrive: true,
    };
  }

  const cleanPath = url.split('?')[0].split('#')[0].toLowerCase();
  const isPdfPath =
    cleanPath.endsWith('.pdf') ||
    cleanPath.endsWith('/pdf') ||
    /[?&](?:format|type)=pdf(?:&|$)/i.test(url);

  if (isPdfPath) {
    return {
      kind: 'pdf',
      thumbnailUrl: null,
      previewEmbedUrl: url,
      openUrl: url,
      hostname,
      isGoogleDrive: false,
    };
  }

  if (isDirectImageUrl(url, cleanPath)) {
    return {
      kind: 'image',
      thumbnailUrl: url,
      previewEmbedUrl: null,
      openUrl: url,
      hostname,
      isGoogleDrive: false,
    };
  }

  return {
    kind: 'external',
    thumbnailUrl: null,
    previewEmbedUrl: null,
    openUrl: url,
    hostname,
    isGoogleDrive: false,
  };
}
