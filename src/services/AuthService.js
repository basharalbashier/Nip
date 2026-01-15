// Simulated OTP delivery service (prints side effects).
class AuthService {
  sendOtpEmail(email) {
    const message = `An email was sent to ${email}`;
    console.log(message);
    return message;
  }

  sendOtpSms(phone) {
    const message = `An SMS was sent to ${phone}`;
    console.log(message);
    return message;
  }
}

module.exports = AuthService;
