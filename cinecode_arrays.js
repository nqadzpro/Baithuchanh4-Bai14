const cinemaSeats = [
    [0, 1, 0, 0, 1, 0, 0, 1, 1, 1],
    [1, 0, 0, 1, 0, 1, 0, 1, 0, 0],
    [0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
    [1, 0, 1, 1, 0, 0, 1, 0, 1, 0],
    [1, 1, 0, 0, 0, 1, 1, 0, 1, 0]
];
let waitlistArray = ["NguyenVanA","TranThiB","LeVanC","NguyenVanD","LuongVanE"];
function bookSeat(row, col) {
    if (
        typeof row !== "number" 
        || typeof col !== "number" 
        || !Number.isInteger(row) 
        || !Number.isInteger(col) 
    ) {
        console.log("Dữ liệu ghế không hợp lệ!");
        return;
    }
    if (row<0 || row>=cinemaSeats.length) {
        console.log("Hàng ghế đặt không hợp lệ!");
        return;
    }
    if (col<0 || col>=cinemaSeats[row].length) {
        console.log("Cột ghế đặt không hợp lệ!");
        return;
    }
    if (cinemaSeats[row][col] === 1) {
        console.log("Ghế này đã được đặt! Vui lòng chọn ghế khác");
    } else {
        cinemaSeats[row][col] = 1;
        console.log(`Đã đặt ghế tại hàng ${row}, cột ${col}`);
    }
}
function addCustomerToWaitlist(name) {
    waitlistArray.push(name);
    console.log(`${name} đã được thêm vào danh sách chờ`);
}
function serveNextCustome() {
    let customer = waitlistArray.shift();
    if (customer) {
        console.log(`Đang phục vụ khách: ${customer}`);
    }
    else {
        console.log("Danh sách hàng chờ trống");
    }
}
bookSeat(0, 1);
bookSeat(1, 1);
bookSeat(99, 1);// sai hàng
bookSeat(1, 99);// sai cột
bookSeat("1", 2);// sai kiểu dữ liệu
bookSeat(1.5, 2);// không phải số nguyên
bookSeat(null, 2);// null
bookSeat(undefined, 2);// undefined
console.log("Danh sách ghế");
console.log(cinemaSeats);
addCustomerToWaitlist("PhamVanF");
console.log("Danh sách chờ");
console.log(waitlistArray);
serveNextCustome();
console.log("Danh sách chờ hiện tại:");
console.log(waitlistArray);

