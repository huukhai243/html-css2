// Lấy form bằng ID
const form = document.getElementById('myForm');

// Lắng nghe sự kiện submit của form
form.addEventListener('submit', function(event) {
    // Ngăn chặn hành vi submit mặc định của form (tránh reload trang)
    event.preventDefault();

    // Thực hiện validation
    if (validateForm()) {
        // Nếu form hợp lệ, có thể gửi dữ liệu đi (ví dụ: dùng fetch/ajax)
        alert('Đăng ký thành công!');
        // form.submit(); // Bỏ comment nếu muốn submit thật sự sau validation
    }
});

// Hàm chính để kiểm tra toàn bộ form
function validateForm() {
    let isValid = true; // Biến cờ (flag) để theo dõi trạng thái hợp lệ của form

    // 1. Lấy các giá trị từ input và các phần tử hiển thị lỗi bằng DOM
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Reset thông báo lỗi trước khi kiểm tra lại
    usernameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';

    // --- Kiểm tra Tên người dùng ---
    if (username.value.trim().length < 3) {
        usernameError.textContent = 'Tên người dùng phải có ít nhất 3 ký tự.';
        isValid = false; // Đặt cờ thành false
    }

    // --- Kiểm tra Email ---
    // Kiểm tra rỗng
    if (email.value.trim() === '') {
        emailError.textContent = 'Email không được để trống.';
        isValid = false;
    } 
    // Kiểm tra định dạng email cơ bản (ví dụ đơn giản)
    else if (!email.value.includes('@') || !email.value.includes('.')) {
        emailError.textContent = 'Email không hợp lệ (cần có @ và .).';
        isValid = false;
    }

    // --- Kiểm tra Mật khẩu ---
    if (password.value.length < 6) {
        passwordError.textContent = 'Mật khẩu phải có ít nhất 6 ký tự.';
        isValid = false;
    }

    // Trả về trạng thái hợp lệ cuối cùng
    return isValid;
}