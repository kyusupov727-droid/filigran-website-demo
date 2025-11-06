import React, { useState, useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';

// ⛳️ ВСТАВЬ СЮДА URL твоего Web App из Google Apps Script
const GAS_URL = 'https://script.google.com/macros/s/AKfycbw5djN6YXqfyh0IzYqHZTwu7tp5z9Gzb5TKyR5GrTfESKn1_TyT8SZ6I62BMGE9nttxgA/exec';

const Contact: React.FC = () => {
  const { t } = useContext(LanguageContext);
  const [status, setStatus] = useState<null | 'sending' | 'ok' | 'err'>(null);
  const [errorText, setErrorText] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrorText('');

    const form = e.currentTarget;
    const fd = new FormData(form);

    // Отправляем как x-www-form-urlencoded — без CORS префлайта
    const body = new URLSearchParams({
      name: String(fd.get('full-name') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      message: String(fd.get('message') || ''),
      source: window.location.href, // полезно видеть, откуда отправили
    } as Record<string, string>);

    try {
      const res = await fetch(GAS_URL, {
        method: 'POST',
        body, // не ставим headers — браузер сам проставит нужный content-type
      });

      // GAS возвращает { ok: true } — пробуем распарсить, но не падаем, если пусто
      const data = await res.json().catch(() => ({} as any));
      if (!res.ok || (data && data.ok === false)) {
        throw new Error(data?.error || data?.tg || 'Send failed');
      }

      setStatus('ok');
      form.reset();
      setTimeout(() => setStatus(null), 5000);
    } catch (err: any) {
      setStatus('err');
      setErrorText(err?.message || 'Ошибка отправки');
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#F8F8F8]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedElement>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t.contact.title}</h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              {t.contact.subtitle}
            </p>
            <div className="mt-8 space-y-4 text-lg">
              <a href="mailto:oleg.orin@gmail.com" className="flex items-center space-x-3 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                <span className="text-gray-700 group-hover:text-red-700 transition-colors">oleg.orin@gmail.com</span>
              </a>
              <a href="https://filigran.uz" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0112 13.5c-2.998 0-5.74-1.1-7.843-2.918" /></svg>
                <span className="text-gray-700 group-hover:text-red-700 transition-colors">filigran.uz</span>
              </a>
            </div>
          </AnimatedElement>

          <AnimatedElement className="bg-white p-8 sm:p-12 rounded-lg shadow-lg" delay="0.2s">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <input type="text" name="full-name" id="full-name" required className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer" placeholder={t.contact.form.name} />
                <label htmlFor="full-name" className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600">{t.contact.form.name}</label>
              </div>
              <div className="relative">
                <input id="email" name="email" type="email" required className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer" placeholder={t.contact.form.email} />
                <label htmlFor="email" className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600">{t.contact.form.email}</label>
              </div>
              <div className="relative">
                <input id="phone" name="phone" type="tel" className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer" placeholder={t.contact.form.phone} />
                <label htmlFor="phone" className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600">{t.contact.form.phone}</label>
              </div>
              <div className="relative">
                <textarea id="message" name="message" rows={3} required className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer" placeholder={t.contact.form.message}></textarea>
                <label htmlFor="message" className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600">{t.contact.form.message}</label>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-transform hover:scale-105 disabled:opacity-60"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? t.contact.form.sending ?? 'Отправляется...' : t.contact.form.button}
                </button>
              </div>

              {status === 'ok' && (
                <p className="text-center text-green-600 font-medium">
                  {t.contact.form.status}
                </p>
              )}
              {status === 'err' && (
                <p className="text-center text-red-600 font-medium">
                  {errorText || 'Ошибка отправки'}
                </p>
              )}
            </form>
          </AnimatedElement>
        </div>
      </div>
    </section>
  );
};

export default Contact;
