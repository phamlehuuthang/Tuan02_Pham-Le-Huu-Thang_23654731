import React, { useState } from "react";
import './Alert.css';

export default function Alert () {
    // dùng useState để tạo state lưu trữ type của Alert để hiển thị
    const [type, setType] = useState("");

    return (
        <div className="alert-container">
            <h2>
                Bài 3 Alert hiện thị theo type được chọn
            </h2>

            <div className="buttons">
                <button onClick={() => setType("success")}>Success</button>
                <button onClick={() => setType("warning")}>Warning</button>
                <button onClick={() => setType("error")}>Error</button>
                <button onClick={() => setType("clear")}>Clear</button>
            </div>

            {/* dùng điều kiện để chỉ hiển thị Alert khi type có giá trị */}
            {type && <div className={`alert alert-${type}`}>This is a {type} alert.</div>}
        </div>
    );
}

