from fastapi import APIRouter, HTTPException, BackgroundTasks
from models.schemas import ContactRequest, ContactResponse
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
import logging

router = APIRouter()
logger = logging.getLogger(__name__)

# In-memory storage for demo (use a real DB like PostgreSQL in production)
contact_submissions: list[dict] = []


def send_email_notification(data: ContactRequest):
    """Send email notification — configure SMTP in .env for production."""
    smtp_host = os.getenv("SMTP_HOST", "")
    smtp_user = os.getenv("SMTP_USER", "")
    smtp_pass = os.getenv("SMTP_PASS", "")
    to_email  = os.getenv("CONTACT_EMAIL", "amnamumtaz402@gmail.com")

    if not smtp_host:
        logger.info(f"[DEMO] New contact from {data.name} <{data.email}> — {data.service}")
        return

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"New Artcad Enquiry: {data.service or 'General'} — {data.name}"
        msg["From"]    = smtp_user
        msg["To"]      = to_email

        html = f"""
        <h2>New Project Enquiry — Artcad</h2>
        <table>
          <tr><td><b>Name</b></td><td>{data.name}</td></tr>
          <tr><td><b>Email</b></td><td>{data.email}</td></tr>
          <tr><td><b>Phone</b></td><td>{data.phone or '—'}</td></tr>
          <tr><td><b>Service</b></td><td>{data.service or '—'}</td></tr>
          <tr><td><b>Message</b></td><td>{data.message}</td></tr>
        </table>
        """
        msg.attach(MIMEText(html, "html"))
        with smtplib.SMTP_SSL(smtp_host, 465) as server:
            server.login(smtp_user, smtp_pass)
            server.sendmail(smtp_user, to_email, msg.as_string())
    except Exception as e:
        logger.error(f"Email send failed: {e}")


@router.post("/contact", response_model=ContactResponse)
async def submit_contact(data: ContactRequest, background_tasks: BackgroundTasks):
    """
    Accept contact form submission.
    Stores to memory + sends email notification in background.
    """
    if not data.name.strip() or not data.email.strip() or not data.message.strip():
        raise HTTPException(status_code=422, detail="Name, email, and message are required.")

    entry = {
        "id":      len(contact_submissions) + 1,
        "name":    data.name,
        "email":   data.email,
        "phone":   data.phone,
        "service": data.service,
        "message": data.message,
    }
    contact_submissions.append(entry)
    background_tasks.add_task(send_email_notification, data)

    return ContactResponse(
        success=True,
        message="Thank you! We'll get back to you within 24 hours."
    )


@router.get("/contact/submissions")
async def get_submissions():
    """Admin endpoint to view submissions (add auth in production!)"""
    return {"count": len(contact_submissions), "data": contact_submissions}
