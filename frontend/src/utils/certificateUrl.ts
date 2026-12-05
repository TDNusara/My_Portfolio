export interface CertificateUrlInfo {
  kind: 'image' | 'pdf' | 'google-drive' | 'external';
  thumbnailUrl: string | null;
  previewEmbedUrl: string | null;
  openUrl: string;
  isGoogleDrive: boolean;
}

const DRIVE_FILE_REGEX =
  /(?:drive\.google\.com\/(?:file\/d\/|open\?.*?id=|uc\?.*?id=|thumbnail\?.*?id=))([a-zA-Z0-9_-]{10,})/i;

export function getCertificateUrlInfo(rawUrl?: string | null): CertificateUrlInfo | null {
  if (!rawUrl) return null;
  const url = rawUrl.trim();
  if (!url) return null;

  const isDriveUrl = /drive\.google\.com/i.test(url);
  if (isDriveUrl) {
    if (/\/drive\/folders\//i.test(url)) {
      return {
        kind: 'external',
        thumbnailUrl: null,
        previewEmbedUrl: null,
        openUrl: url,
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
        isGoogleDrive: true,
      };
    }

    return {
      kind: 'external',
      thumbnailUrl: null,
      previewEmbedUrl: null,
      openUrl: url,
      isGoogleDrive: true,
    };
  }

  const cleanPath = url.split('?')[0].split('#')[0].toLowerCase();
  if (cleanPath.endsWith('.pdf')) {
    return {
      kind: 'pdf',
      thumbnailUrl: null,
      previewEmbedUrl: url,
      openUrl: url,
      isGoogleDrive: false,
    };
  }

  return {
    kind: 'image',
    thumbnailUrl: url,
    previewEmbedUrl: null,
    openUrl: url,
    isGoogleDrive: false,
  };
}
