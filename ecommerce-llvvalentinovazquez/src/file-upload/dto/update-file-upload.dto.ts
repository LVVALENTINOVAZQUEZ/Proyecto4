import { PartialType } from '@nestjs/mapped-types';
import { CreateFileUploadDto } from './create-file-upload.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateFileUploadDto extends PartialType(CreateFileUploadDto) {
     @ApiPropertyOptional({ description: 'ID del archivo a actualizar', example: 'a3f1b2c4-d5e6-7890-ab12-cd34ef56gh78' })
  id?: string;
}




