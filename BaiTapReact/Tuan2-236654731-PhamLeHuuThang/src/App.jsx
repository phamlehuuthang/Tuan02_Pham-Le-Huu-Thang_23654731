import React, { useState } from 'react'
import Button from './components/Button/Button'
import './App.css'

function App() {
  // 1. Tạo state để lưu mã màu nền. Mặc định là màu trắng.
  const [themeColor, setThemeColor] = useState('#ffffff');

  // 2. Định nghĩa các mã màu tương ứng với từng loại nút
  const colors = {
    primary: '#007bff', // Màu xanh dương
    success: '#28a745', // Màu xanh lá
    danger: '#dc3545'   // Màu đỏ
  }

  return (
    // 3. Áp dụng themeColor vào style của div bao ngoài cùng
    <div style={{ 
        backgroundColor: themeColor,
        minHeight: '100vh',
        width: '100%',
        transition: 'all 0.4s ease',
        padding: '50px',
        textAlign: 'center'
    }}>
      <h1 style={{ color: themeColor === '#ffffff' ? '#000' : '#fff' }}>
        Click để đổi màu nền trang web
      </h1>

      <div style={{ display: 'flex', gap: '15px' , justifyContent: 'center', alignContent: 'center'}}>
        
        <Button type="primary" onClick={() => setThemeColor(colors.primary)}>
          Xanh Dương
        </Button>

        <Button 
          type="success" 
          onClick={() => setThemeColor(colors.success)}
        >
          Xanh Lá
        </Button>

        <Button 
          type="danger" 
          onClick={() => setThemeColor(colors.danger)}
        >
          Màu Đỏ
        </Button>
      </div>
    </div>
  );
}

export default App
