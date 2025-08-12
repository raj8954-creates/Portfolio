# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com/) and create a free account
2. Verify your email address

## Step 2: Create Email Service
1. Go to **Email Services** in your dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID** (format: `service_xxxxxxx`)

## Step 3: Create Email Template
1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Use this template content:

```
Subject: New Contact from {{from_name}}

Hello Raj,

You have received a new message from your portfolio website:

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

Best regards,
Portfolio Contact Form
```

4. Save and copy your **Template ID** (format: `template_xxxxxxx`)

## Step 4: Get Public Key
1. Go to **Account** → **General** in your dashboard
2. Find your **Public Key** (format: `user_xxxxxxxxxxxxxxxxx`)
3. Copy this key

## Step 5: Update Contact.js
Replace the placeholders in `src/components/Contact.js`:

```javascript
const result = await emailjs.send(
  'service_xxxxxxx',        // Your Service ID
  'template_xxxxxxx',       // Your Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
    to_name: 'Raj Ajmera'
  },
  'user_xxxxxxxxxxxxxxxxx' // Your Public Key
);
```

## Step 6: Test the Form
1. Start your development server: `npm start`
2. Navigate to the contact section
3. Fill out and submit the form
4. Check your email for the message

## Troubleshooting
- Ensure all IDs are correct and match your EmailJS dashboard
- Check browser console for any error messages
- Verify your email service is properly configured
- Make sure your template variables match the form data