const tiers = {
  regular: { name: 'Regular', price: 100 },
  vip:     { name: 'VIP', price: 500 },
  vvip:    { name: 'VVIP', price: 1000 }
};

let selectedTier = null;
let lastRef = null;

const BASE_VERIFY_URL = 'https://www.pornhub.com/';

// SELECT TIER
document.querySelectorAll('.tier-card').forEach(card => {
  card.querySelector('.selectBtn').addEventListener('click', () => {
    selectedTier = card.dataset.tier;
    showCheckout();
  });
});

function showCheckout() {
  hideAll();
  document.getElementById('checkout').classList.remove('hidden');
  const t = tiers[selectedTier];
  document.getElementById('checkoutTier').textContent = t.name + ' Fan Card';
  document.getElementById('checkoutPrice').textContent = '₦' + t.price;
}

document.getElementById('backBtn').addEventListener('click', () => {
  hideAll();
  document.getElementById('selection').classList.remove('hidden');
});

// PAY
document.getElementById('payBtn').addEventListener('click', () => {
  const email = document.getElementById('email').value;
  if (!email) { alert('Enter your email first'); return; }
  const t = tiers[selectedTier];

  const handler = PaystackPop.setup({
    key: 'pk_test_b51fa1e2a551b1845b8d0ac2e4560572f7026995',
    email: email,
    amount: t.price * 100,
    currency: 'NGN',
    callback: function (response) {
      lastRef = response.reference;
      showSuccess(response.reference);
      document.getElementById('detailsEmail').value = email;
    },
    onClose: function () {
      alert('Payment window closed');
    }
  });

  handler.openIframe();
});

// SUCCESS SCREEN (QR shown here)
function showSuccess(ref) {
  hideAll();
  document.getElementById('successPanel').classList.remove('hidden');
  document.getElementById('successRef').textContent = 'Ref: ' + ref;

  const verifyUrl = `${BASE_VERIFY_URL}?ref=${ref}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(verifyUrl)}`;
  document.getElementById('qrCode').src = qrSrc;
  document.getElementById('qrLink').href = verifyUrl;
}

document.getElementById('continueBtn').addEventListener('click', () => {
  hideAll();
  document.getElementById('detailsForm').classList.remove('hidden');
});

// DETAILS FORM
document.getElementById('submitDetailsBtn').addEventListener('click', () => {
  const fullName = document.getElementById('fullName').value;
  const email = document.getElementById('detailsEmail').value;
  const address = document.getElementById('address').value;

  if (!fullName || !email || !address) {
    alert('Fill in all fields');
    return;
  }

  showCard(fullName, address, lastRef);
});

// FINAL CARD (no QR — already shown earlier)
function showCard(name, address, ref) {
  hideAll();
  document.getElementById('ticketView').classList.remove('hidden');

  const t = tiers[selectedTier];
  document.getElementById('ticketTierName').textContent = t.name + ' Fan Card';
  document.getElementById('ticketHolder').textContent = name;
  document.getElementById('ticketAddress').textContent = address;
  document.getElementById('ticketRef').textContent = 'Ref: ' + ref;
}

// HELPER
function hideAll() {
  ['selection', 'checkout', 'successPanel', 'detailsForm', 'ticketView'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
}