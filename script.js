let currentOperand = '0';
let previousOperand = '';
let operation = null;

// Fungsi untuk format angka dengan pemisah ribuan
function formatNumber(num) {
    // Pisahkan bagian integer dan desimal
    const parts = num.split('.');
    const integerPart = parts[0];
    const decimalPart = parts[1];
    
    // Format bagian integer dengan titik sebagai pemisah ribuan
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    // Gabungkan kembali dengan desimal jika ada
    if (decimalPart != null) {
        return formattedInteger + ',' + decimalPart;
    } else {
        return formattedInteger;
    }
}

// Fungsi untuk menghapus format (titik pemisah ribuan)
function removeFormat(num) {
    return num.replace(/\./g, '').replace(',', '.');
}

function updateDisplay() {
    // Format angka untuk ditampilkan
    const displayValue = currentOperand === '' ? '0' : formatNumber(currentOperand);
    document.getElementById('currentOperand').textContent = displayValue;
    
    if (operation != null) {
        const formattedPrevious = formatNumber(previousOperand);
        document.getElementById('previousOperand').textContent = 
            `${formattedPrevious} ${operation}`;
    } else {
        document.getElementById('previousOperand').textContent = '';
    }
}

function appendNumber(number) {
    // Cegah multiple decimal points (koma)
    if (number === ',' && currentOperand.includes(',')) return;
    
    // Ganti '0' awal dengan angka baru, kecuali untuk koma desimal
    if (currentOperand === '0' && number !== ',') {
        currentOperand = number;
    } else {
        currentOperand = currentOperand + number;
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        calculate();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

function calculate() {
    let result;
    // Hapus format sebelum perhitungan
    const prev = parseFloat(removeFormat(previousOperand));
    const current = parseFloat(removeFormat(currentOperand));
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                alert('Tidak bisa membagi dengan nol!');
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // Format hasil untuk angka yang sangat besar atau sangat kecil
    if (Math.abs(result) > 999999999999 || (Math.abs(result) < 0.000001 && result !== 0)) {
        currentOperand = result.toExponential(6);
    } else {
        // Batasi desimal untuk hasil yang lebih rapi
        currentOperand = parseFloat(result.toFixed(10)).toString();
    }
    
    operation = null;
    previousOperand = '';
    updateDisplay();
}

function clearCalculator() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
    updateDisplay();
}

function deleteNumber() {
    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }
    if (currentOperand === '') {
        currentOperand = '0';
    }
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '.' || e.key === ',') {
        appendNumber(',');
    } else if (e.key === '+' || e.key === '-') {
        chooseOperation(e.key);
    } else if (e.key === '*') {
        chooseOperation('×');
    } else if (e.key === '/') {
        e.preventDefault();
        chooseOperation('÷');
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Escape') {
        clearCalculator();
    } else if (e.key === 'Backspace') {
        deleteNumber();
    }
});

updateDisplay();