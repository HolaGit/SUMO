function calculateage(dob) {
    var today = new Date();
    var birthDate = new Date(dob);
    var age = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

function sumarnterminos(n) {
    var suma = 0;
    for (var i = 1; i <= n; i++) {
        suma += i;
    }
    return suma;
};

function fibonasi