// Hiển thị tên and Tuổi

function showInfo(name, age){
    console.log(`Tên: ${name}, Age: ${age}`)
}

// Hàm tính tuổi 
function calcAge(yearOfBith){
    const currentYear = new Date(). getFullYear();
    return currentYear - yearOfBith;
}


showInfo("Nguyen Van Jank", 17);

const year = 2005;
console.log(`Năm sinh: ${year}, Tuổi: ${calcAge(year)}`)