function payWithPaystack(e) {
  e.preventDefault();
  var handler = PaystackPop.setup({
    key: 'pk_test_347875258858141ad847866866f9514dfe952e4b',
    email: document.getElementById('email').value,
    amount: document.getElementById('amount').value * 100,
    currency: 'NGN',
    callback: function(response){
      window.location.href = "success.html";
    },
    onClose: function(){
      alert('Transaction was not completed, window closed.');
    }
  });
  handler.openIframe();
}