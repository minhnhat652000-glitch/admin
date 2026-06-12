import { useEffect, useState } from 'react'
import './App.css'
import { redirect, useRoutes } from 'react-router-dom'
import routes from './routes'
import { getMe } from './api/brand'
import { useStore } from './services/store'
import { message } from 'antd'

function App() {
  const element = useRoutes(routes)
  const { updateUser } = useStore()

  useEffect(() => {
    const configColor = localStorage.getItem("systemConfig")
    if (configColor) {
      return
    } else {
      let formData = {
        mode: "gradient",
        primary: "",
        secondary: "",
        gradient: {
          type: "linear",
          degree: 180,
          stops: ["#051D74 0%", "#0937DA 100%"],

        },
      }
      applyThemeToSystem(formData)
    }

  }, [])
  const applyThemeToSystem = (theme: any, typography?: any) => {
    const root = document.documentElement;
    const primary = theme?.primary || "#4f46e5";
    const secondary = theme?.secondary || "#06b6d4";
    const accent = theme?.accent || "#f59e0b";
    root.style.setProperty("--color-primary", primary);
    root.style.setProperty("--color-secondary", secondary);
    root.style.setProperty("--color-accent", accent);

    if (theme.mode === "gradient" && theme.gradient?.stops?.length) {
      const { type, degree = 90, stops } = theme.gradient;

      const gradient =
        type === "radial"
          ? `radial-gradient(circle, ${stops.join(", ")})`
          : `linear-gradient(${degree}deg, ${stops.join(", ")})`;
      root.style.setProperty("--sidebar-gradient", gradient);
    } else {
      root.style.removeProperty("--sidebar-primary");
    }

    if (typography?.fontFamily) {
      document.body.style.fontFamily = typography.fontFamily;
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        redirect('/signin');
        return;
      }

      try {
        redirect('/dashboard');
        const res = await getMe();
        if (res.status_code === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user')
          redirect('/signin');
          localStorage.setItem('language', 'vi');
          localStorage.removeItem('systemConfig')
          updateUser!({});
        }
        updateUser!(res.data);
      } catch (error) {
        localStorage.removeItem('user')
        localStorage.removeItem('token');
        localStorage.setItem('language', 'vi');
        localStorage.removeItem('systemConfig')
        updateUser!({});
        redirect('/signin');
      }
    };

    initAuth();
  }, []);

  return (
    <>
      {element}
    </>
  )
}

export default App
