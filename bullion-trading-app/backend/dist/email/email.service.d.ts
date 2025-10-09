import { OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { SendEmailDto } from "./dto/send-email.dto";
export declare class EmailService implements OnModuleInit {
    private readonly configService;
    private readonly logger;
    private transporter;
    private emailTemplates;
    constructor(configService: ConfigService);
    onModuleInit(): Promise<void>;
    private loadTemplates;
    private formatRecipients;
    private getTemplate;
    sendEmail(sendEmailDto: SendEmailDto): Promise<{
        messageId: string;
        previewUrl?: string;
    }>;
    sendWelcomeEmail(email: string, name: string): Promise<{
        messageId: string;
        previewUrl?: string;
    }>;
    sendPasswordResetEmail(email: string, name: string, resetLink: string): Promise<{
        messageId: string;
        previewUrl?: string;
    }>;
    sendPaymentConfirmation(email: string, name: string, paymentDetails: any): Promise<{
        messageId: string;
        previewUrl?: string;
    }>;
}
