const api = {
  post: async (url, data, config = {}) => {
    const baseURL = 'http://localhost:3000/api';
    const response = await fetch(`${baseURL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.headers || {}),
      },
      body: JSON.stringify(data),
    });

    const responseData = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(responseData.message || 'Request failed');
      error.response = {
        status: response.status,
        data: responseData,
      };
      throw error;
    }

    return {
      status: response.status,
      data: responseData,
      headers: response.headers,
    };
  }
};

export default api;