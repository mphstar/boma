import { useState, type FormEvent } from 'react';
import '../../styles/login.css';

export function LoginPage({ onLogin }: { onLogin: (remember: boolean) => void }) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email')).trim().toLowerCase();
    const password = String(formData.get('password'));
    if (!['admin@mail.com', 'admin@gmail.com'].includes(email) || password !== '12344321') {
      setError(true);
      return;
    }
    setError(false);
    onLogin(remember);
  }

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <aside className="admin-login__art" aria-label="Wisata air terjun di Gunung Pasang">
          <p className="admin-login__location">Gunung Pasang, Jember</p>
          <div className="admin-login__story">
            <p className="admin-login__quote">Temukan<br />keindahan<br />alam.</p>
            <p>Kelola wisata dan kunjungan SAI-Agro dalam satu tempat.</p>
          </div>
        </aside>

        <section className="admin-login__panel" aria-labelledby="admin-login-title">
        <div className="admin-login__brand">
          <img src="/assets/logo-mark.png" width="25" height="28" alt="" />
          SAI-Agro
        </div>

        <div className="admin-login__content">
          <header className="admin-login__intro">
            <h1 id="admin-login-title">Selamat Datang</h1>
            <p>Masuk untuk mengakses dashboard pengelola.</p>
          </header>

          <form className="admin-login__form" onSubmit={handleSubmit}>
            {error && <p className="admin-login__error" role="alert">Email atau password salah.</p>}
            <div className="admin-login__field">
              <label htmlFor="admin-email">Email</label>
              <input id="admin-email" name="email" type="text" inputMode="email" autoComplete="username" placeholder="Masukkan email" required />
            </div>
            <div className="admin-login__field">
              <label htmlFor="admin-password">Kata sandi</label>
              <div className="admin-login__password">
                <input id="admin-password" name="password" type={passwordVisible ? 'text' : 'password'} autoComplete="current-password" placeholder="Masukkan kata sandi" required />
                <button className="admin-login__eye" type="button" onClick={() => setPasswordVisible(!passwordVisible)} aria-label={passwordVisible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="2.5" />
                    {passwordVisible && <path d="m3 3 18 18" />}
                  </svg>
                </button>
              </div>
            </div>

            <label className="admin-login__remember">
              <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /> Ingat saya
            </label>
            <button className="admin-login__submit" type="submit">Masuk</button>
          </form>
        </div>

        <a className="admin-login__back" href="/#/">← Kembali ke beranda</a>
        </section>
      </div>
    </main>
  );
}
