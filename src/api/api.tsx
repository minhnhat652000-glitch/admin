import axios from 'axios'
const { VITE_API_URL, VITE_API_VERSION } = import.meta.env
const commonApi = axios.create({
  baseURL: `${VITE_API_URL}${VITE_API_VERSION}`
})
commonApi.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${JSON.parse(token)}`
    }
    config.headers['custom-language'] = 'vi'
    config.headers['ngrok-skip-browser-warning'] = '69420'
    return config
  },
  function (error) {
    return Promise.reject(error)
  }
)
commonApi.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('error Axios',error)
    // if (error.response?.status === 401) {
    //   // token hết hạn
    //   localStorage.removeItem("token");
    //   localStorage.removeItem('user')
    //   localStorage.removeItem('systemConfig')
    //   window.location.href = "/signin";
    // }

    return Promise.reject(error);
  }
)
export default commonApi
