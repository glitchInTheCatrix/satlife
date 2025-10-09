import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import {
  SendEmailDto,
  EmailRecipient,
  EmailAttachment,
} from "./dto/send-email.dto";
import * as nodemailer from "nodemailer";
import * as handlebars from "handlebars";
import * as path from "path";
import * as fs from "fs";
import { promisify } from "util";

const readFile = promisify(fs.readFile);

@Injectable()
export class EmailService implements OnModuleInit {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;
  private emailTemplates: Map<string, handlebars.TemplateDelegate> = new Map();

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    // Initialize email transporter with dummy credentials for development
    this.transporter = nodemailer.createTransport({
      host: this.configService.get("EMAIL_HOST") || "smtp.ethereal.email",
      port: this.configService.get("EMAIL_PORT") || 587,
      secure: this.configService.get("EMAIL_SECURE") === "true",
      auth: {
        user: this.configService.get("EMAIL_USER") || "user@example.com",
        pass: this.configService.get("EMAIL_PASSWORD") || "password",
      },
      logger: this.configService.get("NODE_ENV") === "development",
      debug: this.configService.get("NODE_ENV") === "development",
    });

    // Load email templates in production, in development we'll use a simple logger
    if (this.configService.get("NODE_ENV") === "production") {
      await this.loadTemplates();
    }
  }

  private async loadTemplates() {
    try {
      const templatesDir = path.join(process.cwd(), "templates", "emails");
      const templateFiles = fs.readdirSync(templatesDir);

      for (const file of templateFiles) {
        if (file.endsWith(".hbs")) {
          const templateName = path.basename(file, ".hbs");
          const templatePath = path.join(templatesDir, file);
          const templateContent = await readFile(templatePath, "utf8");
          this.emailTemplates.set(
            templateName,
            handlebars.compile(templateContent)
          );
          this.logger.log(`Loaded email template: ${templateName}`);
        }
      }
    } catch (error) {
      this.logger.warn(
        "No email templates directory found or error loading templates",
        error
      );
    }
  }

  private formatRecipients(
    recipients: EmailRecipient[]
  ): string | { address: string; name?: string }[] {
    if (!recipients || recipients.length === 0) {
      return [];
    }
    return recipients.map((recipient) => ({
      address: recipient.email,
      name: recipient.name,
    }));
  }

  private getTemplate(
    templateName: string,
    context: any = {}
  ): string | undefined {
    const template = this.emailTemplates.get(templateName);
    if (!template) {
      this.logger.warn(`Template ${templateName} not found`);
      return undefined;
    }
    return template(context);
  }

  async sendEmail(
    sendEmailDto: SendEmailDto
  ): Promise<{ messageId: string; previewUrl?: string }> {
    const { to, subject, text, html, cc, bcc, attachments, template, context } =
      sendEmailDto;

    // If template is provided, use it to generate HTML
    let emailHtml = html;
    if (template) {
      emailHtml = this.getTemplate(template, context) || html;
    }

    const mailOptions: nodemailer.SendMailOptions = {
      from:
        this.configService.get("EMAIL_FROM") || "noreply@bulliontrading.com",
      to: this.formatRecipients(to),
      subject,
      text,
      html: emailHtml,
      cc: cc ? this.formatRecipients(cc) : undefined,
      bcc: bcc ? this.formatRecipients(bcc) : undefined,
      attachments: attachments?.map((attachment) => ({
        filename: attachment.filename,
        content: Buffer.from(attachment.content, "base64"),
        contentType: attachment.contentType,
      })),
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);

      // In development, log the preview URL for testing
      let previewUrl: string | undefined;
      if (this.configService.get("NODE_ENV") !== "production") {
        previewUrl = nodemailer.getTestMessageUrl(info) || undefined;
        if (previewUrl) {
          this.logger.log(`Preview URL: ${previewUrl}`);
        }
      }

      this.logger.log(`Email sent: ${info.messageId}`);
      return { messageId: info.messageId, previewUrl };
    } catch (error) {
      this.logger.error("Error sending email", error);
      throw error;
    }
  }

  // Helper methods for common email types
  async sendWelcomeEmail(
    email: string,
    name: string
  ): Promise<{ messageId: string; previewUrl?: string }> {
    return this.sendEmail({
      to: [{ email, name }],
      subject: "Welcome to Bullion Trading App",
      template: "welcome",
      context: { name },
    });
  }

  async sendPasswordResetEmail(
    email: string,
    name: string,
    resetLink: string
  ): Promise<{ messageId: string; previewUrl?: string }> {
    return this.sendEmail({
      to: [{ email, name }],
      subject: "Password Reset Request",
      template: "password-reset",
      context: { name, resetLink },
    });
  }

  async sendPaymentConfirmation(
    email: string,
    name: string,
    paymentDetails: any
  ): Promise<{ messageId: string; previewUrl?: string }> {
    return this.sendEmail({
      to: [{ email, name }],
      subject: "Payment Confirmation",
      template: "payment-confirmation",
      context: { name, ...paymentDetails },
    });
  }
}
