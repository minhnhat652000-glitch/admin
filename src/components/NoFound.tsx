import { Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-gray-500 mb-6">
        Không tìm thấy trang bạn yêu cầu
      </p>

      <Button type="primary" onClick={() => navigate("/")}>
        Đăng nhập
      </Button>
    </div>
  );
}