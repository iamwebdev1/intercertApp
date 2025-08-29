import { Injectable } from '@angular/core';

declare const grecaptcha: any;

@Injectable({
  providedIn: 'root'
})
export class RecaptchaService {
  private siteKey = '6LdmULQrAAAAAIEdfbuA40l7d5asVQC9OtpJVtH8';

  execute(action: string): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!grecaptcha) return reject('reCAPTCHA not loaded');
      grecaptcha.ready(() => {
        grecaptcha.execute(this.siteKey, { action }).then(resolve).catch(reject);
      });
    });
  }
}
