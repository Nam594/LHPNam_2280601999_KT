# Hướng dẫn cài đặt MongoDB

## Cách 1: Sử dụng MongoDB Atlas (Cloud - Khuyến nghị)

1. Truy cập [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Tạo tài khoản miễn phí
3. Tạo cluster mới
4. Lấy connection string và cập nhật file `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lhpnam_kt
```

## Cách 2: Cài đặt MongoDB Local

### Windows:
1. Tải MongoDB Community Server từ [trang chính thức](https://www.mongodb.com/try/download/community)
2. Cài đặt với thiết lập mặc định
3. Khởi động MongoDB service:
   - Mở Services (services.msc)
   - Tìm "MongoDB Server" và Start
4. Hoặc chạy mongod từ command line:
```bash
mongod --dbpath "C:\data\db"
```

### macOS (với Homebrew):
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Linux (Ubuntu):
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

## Kiểm tra kết nối

Sau khi cài đặt MongoDB, chạy:
```bash
npm run seed
```

Nếu thành công, bạn sẽ thấy:
```
Connected to MongoDB
Roles created successfully
Users created successfully
Seed data completed!
```

## Dữ liệu mẫu

Sau khi seed data thành công, bạn sẽ có:

### Roles:
- Admin (Administrator role with full access)
- User (Regular user role)  
- Moderator (Moderator role with limited admin access)

### Users:
- admin/admin123 (admin@example.com) - Status: true
- lhpnam/nam123 (lhpnam@example.com) - Status: false
- moderator1/mod123 (mod@example.com) - Status: true