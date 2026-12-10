import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import { Provider } from 'react-redux';
import { store } from './store/store.js';

import './index.css'
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import MyList from './pages/MyList.jsx';

import AdminDashboardPage from './admin/pages/AdminDashboardPage.jsx';
import AdminMoviesPage from './admin/pages/AdminMoviesPage.jsx';
import AdminContentFormPage from './admin/pages/AdminContentFormPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='login' element={<LoginPage />} />
          <Route path='register' element={<RegisterPage />} />
          <Route path='mylist' element={<MyList />} />
          <Route path='admin-dashboard' element={<AdminDashboardPage />} />
          <Route path='admin-film' element={<AdminMoviesPage />} />
          <Route path='admin-content-form' element={<AdminContentFormPage />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
