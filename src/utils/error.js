export const getQueryErrorMessage = (error) =>
  error?.data?.error?.message ||
  error?.error ||
  (error?.status != null
    ? `Request failed (${error.status})`
    : "Request failed");
