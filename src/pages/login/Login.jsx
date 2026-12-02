import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react'
import { useForm } from 'react-hook-form';
import loginSchema from './schemas/login-schema';

const Login = () => {
     const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
      } = useForm({ resolver: zodResolver(loginSchema) });
      const onSubmit = async (data) => {
    console.log(data);

    await new Promise((resolve) => setTimeout(resolve, 5000));
  };
   return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan Lengkapi Form Dibawah Ini</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="text"
                placeholder="Masukkan Email Kamu"
                className="input input-md"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-700">{errors.email.message}</p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="text"
                placeholder="Masukkan Password Kamu"
                className="input input-md"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-700">{errors.password.message}</p>
              )}
            </label>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? <span className="loading loading-spinner loading-sm"></span> : "Buat Akun"}
            </button>
            <button type="reset" className="btn btn-outline">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login