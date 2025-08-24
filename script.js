document.getElementById ('loginButton').addEventListener ("click", function (e) {
  e.preventDefault ();

  const mobileNumber = '0123456789';
  const password = '1234';

  const mobileNumberConvert = parseInt(
    document.getElementById ('mobileNumber').value
  );
  const passwordConvert = parseInt(document.getElementById ('password').value);

    if (mobileNumberConvert === parseInt(mobileNumber) && passwordConvert === parseInt(password)) {
      window.location.href = './home.html';
    } else {
      alert('Invalid mobile number or password');
    }
  
});
