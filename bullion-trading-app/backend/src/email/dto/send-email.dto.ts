import {
  IsEmail,
  IsString,
  IsOptional,
  IsArray,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";
export class EmailRecipient {
  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  name?: string;
}

export class EmailAttachment {
  @IsString()
  filename: string;

  @IsString()
  content: string; // Base64 encoded content

  @IsString()
  @IsOptional()
  contentType?: string;
}

export class SendEmailDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmailRecipient)
  to: EmailRecipient[];

  @IsString()
  subject: string;

  @IsString()
  @IsOptional()
  text?: string;

  @IsString()
  @IsOptional()
  html?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmailRecipient)
  @IsOptional()
  cc?: EmailRecipient[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmailRecipient)
  @IsOptional()
  bcc?: EmailRecipient[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmailAttachment)
  @IsOptional()
  attachments?: EmailAttachment[];

  @IsString()
  @IsOptional()
  template?: string;

  @IsOptional()
  context?: Record<string, any>;
}
