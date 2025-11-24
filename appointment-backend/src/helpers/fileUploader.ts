import multer from "multer";
import path from "path";
import fs from "fs";
import { ICloudinaryResponse, IFile } from "../interfaces/file";
import { cloudinaryUpload } from "../config/cloudinary.config";

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, path.join(process.cwd(), "uploads"));
  },
  filename: function(req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

const uploadToCloudinary = async (
  file: IFile
): Promise<ICloudinaryResponse | undefined> => {
  return new Promise((resolve, reject) => {
    cloudinaryUpload.uploader.upload(file.path, (error: any, result: any) => {
      fs.unlinkSync(file.path);
      if (error) {
        reject(error);
      } else {
        resolve(result);
      }
    });
  });
};

// Direct cloudinary upload function for direct use
const cloudinaryDirectUpload = async (
  filePath: string,
  options?: Record<string, any>
): Promise<ICloudinaryResponse> => {
  return new Promise((resolve, reject) => {
    cloudinaryUpload.uploader.upload(
      filePath,
      options,
      (error: any, result: any) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
  });
};

export const fileUploader = {
  upload,
  uploadToCloudinary,
  cloudinaryDirectUpload,
};
