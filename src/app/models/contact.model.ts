export interface ContactModel {
  f_name: string;
  l_name: string;
  email: string;
  phone: string;
  message: string;
  captcha?: string; // optional
}
