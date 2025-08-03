
let isAdmin = false;

function showHome() {
  document.getElementById('home-view').classList.remove('hidden');
  document.getElementById('admin-view').classList.add('hidden');
  document.getElementById('login-view').classList.add('hidden');
  document.getElementById('home-btn').classList.add('active');
  document.getElementById('admin-btn').classList.remove('active');
}

function showAdmin() {
  if (isAdmin) {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    document.getElementById('login-view').classList.add('hidden');
  } else {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('login-view').classList.remove('hidden');
  }
  document.getElementById('home-btn').classList.remove('active');
  document.getElementById('admin-btn').classList.add('active');
}

function adminLogin() {
  const password = document.getElementById('admin-password').value.trim();
  if (password === 'admin123') {
    isAdmin = true;
    showAdmin();
  } else {
    alert('Incorrect password.');
  }
}

function handleLoginKeypress(e) {
  if (e.key === 'Enter') adminLogin();
}

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('home-btn').addEventListener('click', showHome);
  document.getElementById('admin-btn').addEventListener('click', showAdmin);
});
