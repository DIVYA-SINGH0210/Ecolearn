import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth'; // your backend

export async function signupUser(email, password) {
  try {
    const res = await axios.post(`${API_URL}/signup`, { email, password });
    return { msg: res.data.msg, otp: res.data.otp }; // OTP for testing
  } catch (err) {
    return { msg: err.response?.data?.msg || 'Signup failed' };
  }
}

export async function loginUser(email, password) {
  try {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    return { msg: res.data.msg, otp: res.data.otp }; // OTP for testing
  } catch (err) {
    return { msg: err.response?.data?.msg || 'Login failed' };
  }
}

export async function verifyOtp(email, otpInput) {
  try {
    const res = await axios.post(`${API_URL}/verify`, { email, otp: otpInput });
    return { msg: res.data.msg, success: res.data.success, token: res.data.token };
  } catch (err) {
    return { msg: err.response?.data?.msg || 'OTP verification failed', success: false };
  }
}
