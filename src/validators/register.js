function validateRegisterInput(input) {
    if(input === null || input === undefined){
        return {valid: false, message: "Thiếu thông tin đăng ký"};
    }
    // Kiểm tra chuỗi
    if (typeof input.email !== "string"){
        return { valid: false, message: "Email phải là chuỗi"};
    }

    if (typeof input.displayName !== "string") {
        return {valid: false, message: "Tên hiển thị phải là chuỗi"};
    }

    if (typeof input.password !== "string"){
        return {valid: false, message: "Mật khẩu phải là chuỗi"};    
    }
    // Kiểm tra trống
    if (input.email.trim() === ""){
        return { valid: false, message: "Email không để trống"};
    }

    if (input.displayName.trim() === "") {
        return {valid: false, message: "Tên hiển thị không được để trống"};
    }

    if (input.password.length < 8){
        return {valid: false, message: "Mật khẩu phải là chuỗi"};    
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.email.trim())){
        return{
            valid: false,
            message: "Email không đúng định dạng"
        };
    }
    return {valid: true};
}
console.log(validateRegisterInput({
  email: "dat@gmail.com",
  displayName: "Dat",
  password: "12345678"
}));