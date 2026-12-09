import { useEffect } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router";

import AuthForm from "../features/AuthForm";
import { registerUser, resetRegister, selectRegister } from "../features/auth/authSlice";
import registerBg from '../assets/images/bg/register.jpg';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error, fieldErrors } = useSelector(selectRegister);

  // Bersihkan sisa error saat pengguna meninggalkan halaman
  useEffect(() => () => {
    dispatch(resetRegister());
  }, [dispatch]);

  const handleRegister = async (values) => {
    try {
      await dispatch(registerUser(values)).unwrap();
      navigate('/login', { replace: true, state: { registered: true } });
    } catch {}
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;

  return (
    <div 
      style={{backgroundImage: `linear-gradient(rgba(0,0,0,.3), rgba(0,0,0,.3)), url(${registerBg})`}}
      className={`w-full min-h-[100vh] grid place-items-center bg-center bg-cover`}
    >
      <AuthForm
        mode='register'
        onSubmit={handleRegister}
        isLoading={status === 'loading'}
        serverError={hasFieldErrors ? '' : error ?? ''}
        fieldErrors={fieldErrors}
      />
    </div>
  )
}