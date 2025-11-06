import React, { useState, useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';

const GAS_URL =
  'https://script.google.com/macros/s/AKfycbw5djN6YXqfyh0IzYqHZTwu7tp5z9Gzb5TKyR5GrTfESKn1_TyT8SZ6I62BMGE9nttxgA/exec';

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

    const body = new URLSearchParams({
      name: String(fd.get('full-name') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      message: String(fd.get('message') || ''),
      source: window.location.href,
    } as Record<string, string>);

    try {
      const res = await fetch(GAS_URL, { method: 'POST', body });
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
          {/* Левая колонка: только заголовок и подзаголовок */}
          <AnimatedElement>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">
              {t.contact.subtitle}
            </p>
          </AnimatedElement>

          {/* Правая колонка: форма */}
          <AnimatedElement className="bg-white p-8 sm:p-12 rounded-lg shadow-lg" delay="0.2s">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <input
                  type="text"
                  name="full-name"
                  id="full-name"
                  required
                  className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer"
                  placeholder={t.contact.form.name}
                />
                <label
                  htmlFor="full-name"
                  className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600"
                >
                  {t.contact.form.name}
                </label>
              </div>

              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer"
                  placeholder={t.contact.form.email}
                />
                <label
                  htmlFor="email"
                  className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600"
                >
                  {t.contact.form.email}
                </label>
              </div>

              <div className="relative">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer"
                  placeholder={t.contact.form.phone}
                />
                <label
                  htmlFor="phone"
                  className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600"
                >
                  {t.contact.form.phone}
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  required
                  className="form-input block w-full bg-transparent border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-red-600 transition-colors pb-2 placeholder-transparent peer"
                  placeholder={t.contact.form.message}
                />
                <label
                  htmlFor="message"
                  className="form-label absolute left-0 -top-6 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-0 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-red-600"
                >
                  {t.contact.form.message}
                </label>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-transform hover:scale-105 disabled:opacity-60"
                  disabled={status === 'sending'}
                >
                  {status === 'sending'
                    ? t.contact.form.sending ?? 'Отправляется...'
                    : t.contact.form.button}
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
