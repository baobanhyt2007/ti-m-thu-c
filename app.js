// ========== ĐĂNG KÝ ==========
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        // Kiểm tra nhập đủ thông tin
        if (!username || !email || !password || !confirmPassword) {
            alert("Vui lòng điền đầy đủ thông tin.");
            return;
        }

        // Kiểm tra ký tự đặc biệt
        const specialChars = /[!@#$%^&*(),.?":{}|<>]/g;
        if (specialChars.test(username) || specialChars.test(password)) {
            alert("Vui lòng không dùng ký tự đặc biệt.");
            return;
        }
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
    alert("Email không hợp lệ.");
    return;
}

        // Kiểm tra xác nhận mật khẩu
        if (password !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp.");
            return;
        }

        // Tạo đối tượng người dùng
        const user = {
            username: username,
            email: email,
            password: password
        };

        // Lưu vào localStorage với key riêng
        localStorage.setItem("user_" + username, JSON.stringify(user));

        alert("Đăng ký thành công!");
        window.location.href = "login.html"; // Điều hướng sang trang login
    });
}
// ========== ĐĂNG NHẬP ==========
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('loginusername').value.trim();
        const password = document.getElementById("loginpassword").value;

        // Kiểm tra rỗng
        if (!username || !password) {
            alert("Vui lòng điền đầy đủ thông tin.");
            return;
        }

        // Lấy tài khoản đã lưu
        const userJSON = localStorage.getItem("user_" + username);
        if (!userJSON) {
            alert("Tài khoản không tồn tại.");
            return;
        }

        const userObj = JSON.parse(userJSON);

        // Kiểm tra mật khẩu
        if (userObj.password !== password) {
            alert("Mật khẩu không đúng.");
            return;
        }

        alert("Đăng nhập thành công!");
        window.location.href = "TRANGCHINH.html";
        
    });
}
