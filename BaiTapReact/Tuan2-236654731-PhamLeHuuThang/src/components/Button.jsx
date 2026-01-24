import React from "react";
import './Button.css';

const Button = ({ type, children, onClick }) => {
    // dùng type prop để xác định kiểu nút nào được sử dụng
    // nếu không có type prop, mặc định là 'primary'
    // dùng className để áp dụng các lớp CSS tương ứng
    // dùng `` để tạo chuỗi class động
    const variant = type || 'primary';
    const className = `btn btn-${variant}`;

    return (
        <button className={className} onClick={onClick}>
            {children} 
            
        </button>
    );
};

export default Button;