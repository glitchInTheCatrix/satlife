export declare class EmailRecipient {
    email: string;
    name?: string;
}
export declare class EmailAttachment {
    filename: string;
    content: string;
    contentType?: string;
}
export declare class SendEmailDto {
    to: EmailRecipient[];
    subject: string;
    text?: string;
    html?: string;
    cc?: EmailRecipient[];
    bcc?: EmailRecipient[];
    attachments?: EmailAttachment[];
    template?: string;
    context?: Record<string, any>;
}
