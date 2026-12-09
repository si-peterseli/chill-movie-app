import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import AuthForm from '../features/AuthForm';
import { loginUser, resetLogin, selectLogin } from '../features/auth/authSlice';
import { getHomePathByRole } from '../utils/roleRedirect';
import loginBg from '../assets/images/bg/login.jpg';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error, fieldErrors } = useSelector(selectLogin);

  // Tujuan setelah login: halaman yang tadinya dicegat route terproteksi, atau beranda
  const notice = location.state?.registered
    ? 'Registrasi berhasil, silakan masuk.'
    : '';

  useEffect(() => () => {
    dispatch(resetLogin());
  }, [dispatch]);

  const handleLogin = async (values) => {
    try {
      const user = await dispatch(loginUser(values)).unwrap();
      const destination = location.state?.from?.pathname ?? getHomePathByRole(user.role);
      navigate(destination, { replace: true });
    } catch {
      // Error sudah tersimpan di store (state.auth.login)
    }
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  return (
    <div
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.3), rgba(0,0,0,.3)), url(${loginBg})` }}
      className="w-full min-h-[100vh] grid place-items-center bg-center bg-cover"
    >
      <AuthForm
        mode="login"
        onSubmit={handleLogin}
        isLoading={status === 'loading'}
        notice={notice}
        serverError={hasFieldErrors ? '' : error ?? ''}
        fieldErrors={fieldErrors}
      />
    </div>
  );
}