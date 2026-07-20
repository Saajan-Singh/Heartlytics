import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.logger import logger

def send_reset_email(email: str, name: str, reset_link: str):
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = os.getenv("SMTP_PORT")
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    smtp_from = os.getenv("SMTP_FROM_EMAIL", "noreply@heartlytics.ai")

    subject = "Reset Your Heartlytics Password"
    
    html_content = f"""
    <html>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #0B1F44;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e7eeff; border-radius: 10px;">
            <h2 style="color: #B7102A;">Heartlytics AI</h2>
            <p>Hello {name or 'Clinical Provider'},</p>
            <p>We received a request to reset the password for your Heartlytics account. Click the button below to reset it. This link is only valid for the next 30 minutes.</p>
            <div style="margin: 30px 0; text-align: center;">
                <a href="{reset_link}" style="background-color: #B7102A; color: white; padding: 12px 24px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">Reset Password</a>
            </div>
            <p>If the button doesn't work, you can copy and paste the following link into your browser:</p>
            <p style="word-break: break-all; background-color: #f9f9ff; padding: 10px; border-radius: 5px;">
                <a href="{reset_link}">{reset_link}</a>
            </p>
            <p style="font-size: 12px; color: #5b403f; margin-top: 30px;">
                If you did not request a password reset, please ignore this email. Your password will remain secure and unchanged.
            </p>
        </div>
    </body>
    </html>
    """

    # Check if SMTP configuration is provided
    if not all([smtp_host, smtp_port, smtp_user, smtp_password]):
        logger.warning("SMTP is not fully configured. Falling back to console logging.")
        logger.info(f"--- RESET EMAIL SIMULATION ---")
        logger.info(f"To: {email}")
        logger.info(f"Subject: {subject}")
        logger.info(f"Reset Link: {reset_link}")
        logger.info(f"------------------------------")
        # Print directly to stdout too to make sure developer sees it
        print(f"\n[DEV MODE] Password Reset Link for {email}: {reset_link}\n")
        return True

    try:
        msg = MIMEMultipart('alternative')
        msg['Subject'] = subject
        msg['From'] = smtp_from
        msg['To'] = email

        part = MIMEText(html_content, 'html')
        msg.attach(part)

        port = int(smtp_port)
        if port == 465:
            server = smtplib.SMTP_SSL(smtp_host, port)
        else:
            server = smtplib.SMTP(smtp_host, port)
            if port == 587:
                server.starttls()
        
        server.login(smtp_user, smtp_password)
        server.sendmail(smtp_from, email, msg.as_string())
        server.quit()
        
        logger.info(f"Password reset email sent to {email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send password reset email to {email}: {str(e)}")
        # Output to console as a backup if SMTP fails in local dev environment
        print(f"\n[SMTP FAILED] Password Reset Link for {email}: {reset_link}\n")
        return False
