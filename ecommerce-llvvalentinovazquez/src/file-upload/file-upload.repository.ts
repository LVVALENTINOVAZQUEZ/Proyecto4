// file-upload.repository.ts
import { Injectable } from "@nestjs/common"
import { UploadApiResponse, v2 as Cloudinary } from "cloudinary"
import toStream = require('buffer-to-stream')

@Injectable()
export class FileUploadRepository {
  async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    if (!file || !file.buffer) throw new Error('No file buffer provided')

    return new Promise((resolve, reject) => {
      const upload = Cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        (error, result) => (error ? reject(error) : resolve(result)),
      )

      toStream(file.buffer).pipe(upload)
    })
  }
}



// import { Injectable } from "@nestjs/common"
// import { UploadApiResponse, v2 as Cloudinary } from "cloudinary"
// import * as toStream from 'buffer-to-stream'
// @Injectable()
// export class FileUploadRepository {
//   async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
//     return new Promise((resolve, reject) => {
//       const upload = Cloudinary.uploader.upload_stream(
//         {
//           resource_type: 'auto',
//         },
//         (error, result) => {
//           if (error) {
//             reject(error)
//           } else {
//             resolve(result)
//           }
//         },
//       )
//       toStream(file.buffer).pipe(upload)

//     })
//   }
// }