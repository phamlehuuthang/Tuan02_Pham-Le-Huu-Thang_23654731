
import Button from './components/Button/Button'
import Alert from './components/Alert/Alert';
import LoginForm from './components/LoginForm/LoginForm';
import ProductList from './components/ProductList/ProductList';
import './App.css'

function App() {
  // bài 2: Đổi màu nền trang web theo nút được click
  // // 1. Tạo state để lưu mã màu nền. Mặc định là màu trắng.
  // const [themeColor, setThemeColor] = useState('#ffffff');

  // // 2. Định nghĩa các mã màu tương ứng với từng loại nút
  // const colors = {
  //   primary: '#007bff', // Màu xanh dương
  //   success: '#28a745', // Màu xanh lá
  //   danger: '#dc3545'   // Màu đỏ
  // }

  return (
    // Bài 2: Đổi màu nền trang web theo nút được click
    // <div style={{ 
    //     backgroundColor: themeColor,
    //     minHeight: '100vh',
    //     width: '100%',
    //     transition: 'all 0.4s ease',
    //     padding: '50px',
    //     textAlign: 'center'
    // }}>
    //   <h1 style={{ color: themeColor === '#ffffff' ? '#000' : '#fff' }}>
    //     Click để đổi màu nền trang web
    //   </h1>

    //   <div style={{ display: 'flex', gap: '15px' , justifyContent: 'center', alignContent: 'center'}}>
        
    //     <Button type="primary" onClick={() => setThemeColor(colors.primary)}>
    //       Xanh Dương
    //     </Button>

    //     <Button 
    //       type="success" 
    //       onClick={() => setThemeColor(colors.success)}
    //     >
    //       Xanh Lá
    //     </Button>

    //     <Button 
    //       type="danger" 
    //       onClick={() => setThemeColor(colors.danger)}
    //     >
    //       Màu Đỏ
    //     </Button>
    //   </div>
    // </div>

    <>
      {/* Bài 3: Alert hiện thị theo type được chọn */}
      {/* <Alert /> */}

      {/* Bài 4: Login Form hiện thị/ẩn khi click nút đóng */}
      {/* <LoginForm /> */}

      {/* Bài 5 Card */}
      <ProductList />
    </>
  );
}

export default App
