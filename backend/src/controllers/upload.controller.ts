import { Request, Response } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import { ENV } from '../config/env';
import { ApiResponse } from '../utils/apiResponse';

if (ENV.CLOUDINARY.CLOUD_NAME && ENV.CLOUDINARY.API_KEY && ENV.CLOUDINARY.API_SECRET) {
  cloudinary.config({
    cloud_name: ENV.CLOUDINARY.CLOUD_NAME,
    api_key: ENV.CLOUDINARY.API_KEY,
    api_secret: ENV.CLOUDINARY.API_SECRET,
  });
}

export const uploadImage = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      ApiResponse.badRequest(res, 'No image file uploaded');
      return;
    }

    // If Cloudinary credentials are fully configured, upload to Cloudinary
    if (ENV.CLOUDINARY.CLOUD_NAME && ENV.CLOUDINARY.API_KEY && ENV.CLOUDINARY.API_SECRET) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'nsr_portfolio',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      });

      ApiResponse.created(
        res,
        {
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          provider: 'cloudinary',
        },
        'Image uploaded to Cloudinary successfully'
      );
      return;
    }

    // Fallback: Local file serving
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;

    ApiResponse.created(
      res,
      {
        url: fileUrl,
        filename: req.file.filename,
        provider: 'local',
      },
      'Image uploaded locally'
    );
  } catch (error: any) {
    ApiResponse.error(res, error.message || 'Image upload failed');
  }
};
