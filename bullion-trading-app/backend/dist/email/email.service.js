"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var EmailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = require("nodemailer");
const handlebars = require("handlebars");
const path = require("path");
const fs = require("fs");
const util_1 = require("util");
const readFile = (0, util_1.promisify)(fs.readFile);
let EmailService = EmailService_1 = class EmailService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(EmailService_1.name);
        this.emailTemplates = new Map();
    }
    async onModuleInit() {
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
        if (this.configService.get("NODE_ENV") === "production") {
            await this.loadTemplates();
        }
    }
    async loadTemplates() {
        try {
            const templatesDir = path.join(process.cwd(), "templates", "emails");
            const templateFiles = fs.readdirSync(templatesDir);
            for (const file of templateFiles) {
                if (file.endsWith(".hbs")) {
                    const templateName = path.basename(file, ".hbs");
                    const templatePath = path.join(templatesDir, file);
                    const templateContent = await readFile(templatePath, "utf8");
                    this.emailTemplates.set(templateName, handlebars.compile(templateContent));
                    this.logger.log(`Loaded email template: ${templateName}`);
                }
            }
        }
        catch (error) {
            this.logger.warn("No email templates directory found or error loading templates", error);
        }
    }
    formatRecipients(recipients) {
        if (!recipients || recipients.length === 0) {
            return [];
        }
        return recipients.map((recipient) => ({
            address: recipient.email,
            name: recipient.name,
        }));
    }
    getTemplate(templateName, context = {}) {
        const template = this.emailTemplates.get(templateName);
        if (!template) {
            this.logger.warn(`Template ${templateName} not found`);
            return undefined;
        }
        return template(context);
    }
    async sendEmail(sendEmailDto) {
        const { to, subject, text, html, cc, bcc, attachments, template, context } = sendEmailDto;
        let emailHtml = html;
        if (template) {
            emailHtml = this.getTemplate(template, context) || html;
        }
        const mailOptions = {
            from: this.configService.get("EMAIL_FROM") || "noreply@bulliontrading.com",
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
            let previewUrl;
            if (this.configService.get("NODE_ENV") !== "production") {
                previewUrl = nodemailer.getTestMessageUrl(info) || undefined;
                if (previewUrl) {
                    this.logger.log(`Preview URL: ${previewUrl}`);
                }
            }
            this.logger.log(`Email sent: ${info.messageId}`);
            return { messageId: info.messageId, previewUrl };
        }
        catch (error) {
            this.logger.error("Error sending email", error);
            throw error;
        }
    }
    async sendWelcomeEmail(email, name) {
        return this.sendEmail({
            to: [{ email, name }],
            subject: "Welcome to Bullion Trading App",
            template: "welcome",
            context: { name },
        });
    }
    async sendPasswordResetEmail(email, name, resetLink) {
        return this.sendEmail({
            to: [{ email, name }],
            subject: "Password Reset Request",
            template: "password-reset",
            context: { name, resetLink },
        });
    }
    async sendPaymentConfirmation(email, name, paymentDetails) {
        return this.sendEmail({
            to: [{ email, name }],
            subject: "Payment Confirmation",
            template: "payment-confirmation",
            context: { name, ...paymentDetails },
        });
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = EmailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map