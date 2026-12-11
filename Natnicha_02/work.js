function registerPassword(p1, p2) {
    if (p1 != "" && p2 != "" && p1 == p2) {
        return "ตั้งรหัสผ่านสำเร็จ";
    } else {
        return "รหัสผ่านไม่ถูกต้อง";
    }
}

function checkPassword() {
    let p1 = document.getElementById("p1").value;
    let p2 = document.getElementById("p2").value;

    let result = registerPassword(p1, p2);

    document.getElementById("result").innerHTML = result;
}
