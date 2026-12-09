export const parseApiError = (error) => {
  if (!error.response) {
    return {
      status: null,
      message: 'Tidak dapat terhubung ke server. Periksa koneksi Anda.',
      fieldErrors: {}
    };
  }

  const { status, data } = error.response;
  const errors = Array.isArray(data?.errors) ? data.errors : [];

  return {
    status,
    message: data?.message || 'Terjadi kesalahan, silahkan coba lagi.',
    fieldErrors: Object.fromEntries(
      errors.filter((e) => e?.field).map((e) => [e.field, e.message])
    )
  };
};

