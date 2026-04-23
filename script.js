// ১. টাইমার লজিক (২০ মিনিটের জন্য)
function startTimer(duration) {
    let timer = duration, minutes, seconds;
    setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;

        if (--timer < 0) {
            timer = duration;
        }
    }, 1000);
}

// ২. অর্ডার ফর্ম সাবমিশন
document.addEventListener('DOMContentLoaded', function() {
    startTimer(60 * 20); // ২০ মিনিট টাইমার

    const orderForm = document.getElementById('orderForm');
    const successMessage = document.getElementById('successMessage');

    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const btn = document.querySelector('.submit-btn');
        btn.innerText = "অর্ডার প্রসেস হচ্ছে...";
        btn.disabled = true;

        // ডেটা সংরক্ষণের সিমুলেশন
        setTimeout(() => {
            orderForm.classList.add('hidden');
            successMessage.classList.remove('hidden');
            alert("আপনার অর্ডারটি সফলভাবে সাবমিট হয়েছে!");
        }, 1500);
    });
});
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = e.parameter;
  sheet.appendRow([data.name, data.phone, data.address, new Date()]);
  return ContentService.createTextOutput("Success");
}
orderForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('name', document.getElementById('name').value);
    formData.append('phone', document.getElementById('phone').value);
    formData.append('address', document.getElementById('address').value);

    // আপনার Google App Script URL এখানে বসান
    fetch('আপনার_গুগল_অ্যাপ_স্ক্রিপ্ট_ইউআরএল', {
        method: 'POST',
        body: formData
    })
    .then(res => {
        orderForm.classList.add('hidden');
        successMessage.classList.remove('hidden');
    })
    .catch(err => alert('অর্ডারটি সেভ করা যায়নি, আবার চেষ্টা করুন।'));
});
// ৩. স্মুথ স্ক্রলিং
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});