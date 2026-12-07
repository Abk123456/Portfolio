export class EmailService {
  constructor({ publicKey, serviceId, templateId, options = {} }) {
    if (!publicKey || !serviceId || !templateId) {
      throw new Error("EmailService requires publicKey, serviceId, and templateId.");
    }

    if (!window.emailjs) {
      throw new Error("EmailJS SDK not found. Load @emailjs/browser before EmailService.js.");
    }

    this.publicKey = publicKey.trim();
    this.serviceId = serviceId.trim();
    this.templateId = templateId.trim();
    this.options = options;

    window.emailjs.init({
      publicKey: this.publicKey,
      ...this.options,
    });
  }

  async send(dataObject) {
    return window.emailjs.send(
      this.serviceId,
      this.templateId,
      dataObject,
      {
        publicKey: this.publicKey,
        ...this.options,
      }
    );
  }
}