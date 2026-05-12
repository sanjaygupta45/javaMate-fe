export const extractApiErrorMessage = (error, fallback = 'Something went wrong') => {
  const data = error?.response?.data;

  if (typeof data === 'string' && data.trim()) {
    return data;
  }

  if (data?.message) {
    return data.message;
  }

  if (Array.isArray(data?.messages) && data.messages.length > 0) {
    return data.messages[0];
  }

  if (error?.message) {
    return error.message;
  }

  return fallback;
};
