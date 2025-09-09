import { Injectable } from '@angular/core';
import { environment } from 'src/environment/environment.prod';

declare const grecaptcha: any;

@Injectable({
  providedIn: 'root'
})
export class RecaptchaService {
  private readonly siteKey = '6LdmULQrAAAAAIEdfbuA40l7d5asVQC9OtpJVtH8';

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
  loadV2(containerSelector: string, callback: (token: string) => void) {
  const loadScript = () => {
    return new Promise<void>((resolve, reject) => {
      if (document.getElementById('recaptcha-script')) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.id = 'recaptcha-script';
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);

      script.onload = () => resolve();
      script.onerror = () => reject('Failed to load reCAPTCHA script');
    });
  };

  loadScript()
    .then(() => this.attemptRender(containerSelector, callback))
    .catch(err => console.error(err));
}

private attemptRender(containerSelector: string, callback: (token: string) => void) {
  const tryRender = () => {
    const container = document.querySelector(containerSelector) as HTMLElement;
    if (container && typeof grecaptcha !== 'undefined' && grecaptcha.render) {
      grecaptcha.render(container, {
        sitekey: this.siteKey,
        callback,
        'expired-callback': () => callback('')
      });
    } else {
      setTimeout(tryRender, 200); // retry until ready
    }
  };
  tryRender();
}


private renderV2(containerSelector: string, callback: (token: string) => void) {
  const attemptRender = () => {
    const container = document.querySelector(containerSelector) as HTMLElement;
    if (container && typeof grecaptcha !== 'undefined') {
      grecaptcha.render(container, {   // ✅ pass the element itself
        sitekey: this.siteKey,
        callback,
        'expired-callback': () => callback('')
      });
    } else {
      setTimeout(attemptRender, 300);
    }
  };
  attemptRender();
}


}
