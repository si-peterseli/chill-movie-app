import { useState } from 'react';
import { NavLink } from 'react-router';

import FormField from '../components/ui/FormField';
import Button from '../components/ui/Button';
import logo from '../assets/images/logo.png';
import googleLogo from '../assets/icons/google-icon.png';

const AUTH_CONTENT = {
  login: {
    title: 'Masuk',
    subtitle: 'Selamat datang kembali!',
    buttonText: 'Masuk',
  }, register: {
    title: 'Daftar',
    subtitle: 'Selamat datang!',
    buttonText: 'Daftar'
  }
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]*\.[^\s@]+$/;

const INITIAL_VALUES = {
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
};

const validate = (values, mode) => {
  const errors = {};
  const isRegister = mode === 'register';

  if (isRegister) {
    const username = values.username.trim();
    if (!username) errors.username = 'Username wajib diisi';
    else if(username.length < 3 || username.length > 50) {
      errors.username = 'Username harus 3-50 karakter';
    }
  }

  const email = values.email.trim();
  if (!email) errors.email = 'Email wajib diisi';
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Format email tidak valid';

  if (!values.password) errors.password = 'Kata sandi wajib diisi';
  else if (isRegister) {
    if (values.password.length < 8) errors.password = 'Kata sandi minimal 8 karakter';
    else if(values.password.length > 72) errors.password = 'Kata sandi maksimal 72 karakter';
  }

  if (isRegister) {
    if (!values.confirmPassword) errors.confirmPassword = 'Konfirmasi kata sandi wajib diisi';
    else if(values.confirmPassword !== values.password) {
      errors.confirmPassword = 'Konfirmasi kata sandi tidak cocok';
    }
  }

  return errors;
};

export default function AuthForm({
  mode,
  onSubmit,
  isLoading = false,
  notice = '',
  serverError = '',
  fieldErrors = {}
 }) {

  const isRegister = mode === 'register';
  const [values, setValues] = useState(INITIAL_VALUES);
  const [clientErrors, setClientErrors] = useState({});

  // Error dari client menang atas error dari server
  const errors = { ...fieldErrors, ...clientErrors };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (clientErrors[name]) {
      setClientErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;

    const validationErrors = validate(values, mode);
    setClientErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const email = values.email.trim();
    onSubmit?.(
      isRegister
        ? { username: values.username.trim(), email, password: values.password }
        : { email, password: values.password }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-10 max-sm:p-6 rounded-2xl w-fit max-sm:w-[90%] bg-[#181A1CD6] flex flex-col items-center"
    >
      <img
        src={logo}
        alt="Chill logo"
        className="w-[163px] max-sm:w-[94px]"
      />
      <div className='mt-[37px] max-sm:mt-5 text-center'>
        <h1 className='text-h3 max-sm:text-body-large-bold text-white'>{AUTH_CONTENT[mode].title}</h1>
        <p className='text-body-medium-regular max-sm:text-caption-2-regular mt-2 max-sm:mt-[4.62px] text-white'>
          {AUTH_CONTENT[mode].subtitle}
        </p>
      </div>

      {isRegister && (
        <FormField
          label="Username"
          id="username"
          name="username"
          type="text"
          placeholder="Masukkan username"
          autoComplete="username"
          value={values.username}
          onChange={handleChange}
          error={errors.username}
          disabled={isLoading}
          className="mt-[37px] max-sm:mt-5"
        />
      )}
      <FormField
        label="Email"
        id="email"
        name="email"
        type="email"
        placeholder="Masukkan email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        disabled={isLoading}
        className="mt-[37px] max-sm:mt-5"
      />
      <FormField
        label="Kata Sandi"
        id="password"
        name="password"
        type="password"
        passwordToggle
        placeholder="Masukkan kata sandi"
        autoComplete={isRegister ? 'new-password' : 'current-password'}
        value={values.password}
        onChange={handleChange}
        error={errors.password}
        disabled={isLoading}
        className="mt-[37px] max-sm:mt-5"
      />
      {isRegister && (
        <FormField
          label="Konfirmasi Kata Sandi"
          id="confirm-password"
          name="confirmPassword"
          type="password"
          passwordToggle
          placeholder="Masukkan kata sandi"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          disabled={isLoading}
          className="mt-[37px] max-sm:mt-5"
        />
      )}

      <div className="flex justify-between items-center w-full mt-[12px] max-sm:mt-[7px] text-body-medium-regular max-sm:text-caption-2-regular text-text-light-secondary">
        <span>
          {isRegister ?  'Sudah': 'Belum'} punya akun?
          <NavLink
            to={isRegister ? '/login' : '/register'}
            className='text-white'
          >
            {isRegister ?  'Masuk' : 'Daftar'}
          </NavLink>
        </span>
        {isRegister && <NavLink to="#" className='text-white'>Lupa kata sandi?</NavLink>}
      </div>

      {notice && (
        <p
          role="status"
          className="w-full mt-4 text-center text-body-small-medium max-sm:text-caption-2-medium text-green-400"
        >
          {notice}
        </p>
      )}

      {serverError && (
        <p
          role="alert"
          className="w-full mt-4 text-center text-body-small-medium max-sm:text-caption-2-medium text-red-400"
        >
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-[8px] max-sm:gap-1 items-center w-full mt-[37px] max-sm:mt-5">
        <Button
          type='submit'
          disabled={isLoading}
          className="w-full border-outline-border bg-extra-background text-body-medium-semibold max-sm:text-caption-2-semibold"
        >
          {isLoading ? 'Memproses...' : AUTH_CONTENT[mode].buttonText}
        </Button>
        <span className='text-body-small-medium max-sm:text-caption-2-medium text-text-light-disabled'>Atau</span>
        <Button
          type="button"
          disabled={isLoading}
          leftIcon={<img
            src={googleLogo}
            alt="google logo"
            className='w-4.5 max-sm:w-2.5 aspect-square'
          />}
          className='w-full border-outline-border bg-transparent text-body-medium-semibold max-sm:text-caption-2-semibold'
        >Masuk dengan Google</Button>
      </div>
    </form>
  );
}