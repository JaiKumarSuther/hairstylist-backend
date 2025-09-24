const nodemailer = require('nodemailer');
const config = require('../config');

// Create email transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: false, // true for 465, false for other ports
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass
    }
  });
};

// Send welcome email
const sendWelcomeEmail = async (userEmail, userName) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Hairstylist Team" <${config.smtp.user}>`,
      to: userEmail,
      subject: 'Welcome to Hairstylist!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Welcome to Hairstylist, ${userName}!</h2>
          <p>Thank you for joining our community of professional hairstylists.</p>
          <p>You now have access to:</p>
          <ul>
            <li>Live workshops with industry experts</li>
            <li>AI-powered styling advice</li>
            <li>Community of fellow stylists</li>
            <li>Gallery of hairstyles and tutorials</li>
          </ul>
          <p>Start your 14-day free trial today!</p>
          <a href="${config.frontendUrl}/dashboard" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Get Started</a>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Welcome email sent to:', userEmail);
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send welcome email');
  }
};

// Send password reset email
const sendPasswordResetEmail = async (userEmail, userName, resetToken) => {
  try {
    const transporter = createTransporter();
    
    const resetUrl = `${config.frontendUrl}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: `"Hairstylist Team" <${config.smtp.user}>`,
      to: userEmail,
      subject: 'Password Reset Request',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>Hi ${userName},</p>
          <p>You requested a password reset for your Hairstylist account.</p>
          <p>Click the button below to reset your password:</p>
          <a href="${resetUrl}" style="background-color: #dc3545; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this, please ignore this email.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Password reset email sent to:', userEmail);
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send password reset email');
  }
};

// Send workshop reminder email
const sendWorkshopReminderEmail = async (userEmail, userName, workshopTitle, workshopDate) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"Hairstylist Team" <${config.smtp.user}>`,
      to: userEmail,
      subject: `Workshop Reminder: ${workshopTitle}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Workshop Reminder</h2>
          <p>Hi ${userName},</p>
          <p>This is a reminder that you're registered for:</p>
          <h3>${workshopTitle}</h3>
          <p><strong>Date:</strong> ${new Date(workshopDate).toLocaleDateString()}</p>
          <p>We look forward to seeing you there!</p>
          <a href="${config.frontendUrl}/workshops" style="background-color: #28a745; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">View Workshop</a>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Workshop reminder sent to:', userEmail);
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send workshop reminder');
  }
};

module.exports = {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendWorkshopReminderEmail
};
