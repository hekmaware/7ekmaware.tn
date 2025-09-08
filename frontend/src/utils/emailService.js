// WhatsApp service for contact form
export const sendWhatsAppMessage = async (formData) => {
  try {
    // Create WhatsApp message with form data
    const message = `Hello! I'm interested in your software development services.

*Name:* ${formData.name}
*Email:* ${formData.email}

*Project Requirements:*
${formData.requirements}

---
This message was sent from the 7EKMAWARE website contact form.`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/21629173456?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    return { success: true };
  } catch (error) {
    console.error('WhatsApp message error:', error);
    throw error;
  }
};

// EmailJS implementation (requires setup)
export const sendEmailWithEmailJS = async (formData) => {
  try {
    const emailjs = await import('@emailjs/browser');
    
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.requirements,
      to_name: '7EKMAWARE Team',
      reply_to: formData.email
    };

    // You need to replace these with your actual EmailJS credentials
    const serviceId = 'service_7ekmaware';
    const templateId = 'template_contact';
    const publicKey = 'your_public_key_here';

    await emailjs.default.send(serviceId, templateId, templateParams, publicKey);
    return { success: true };
  } catch (error) {
    console.error('EmailJS error:', error);
    throw error;
  }
};
