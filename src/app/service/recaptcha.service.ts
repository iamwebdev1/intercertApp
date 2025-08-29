import { Injectable } from '@angular/core';
import { environment } from 'src/environment/environment.prod';

declare const grecaptcha: any;

@Injectable({
  providedIn: 'root'
})
export class RecaptchaService {
  private readonly siteKey = environment.recaptcha.siteKey;

  execute(action: string): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!grecaptcha) {
        return reject(new Error('reCAPTCHA not loaded')); // ✅ reject with Error
      }

      grecaptcha.ready(() => {
        grecaptcha.execute(this.siteKey, { action })
          .then((token: string) => resolve(token))
          .catch((err: any) => reject(new Error(err)));
      });
    });
  }
}
