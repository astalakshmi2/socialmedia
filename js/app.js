/* NovaConnect frontend interactions for auth forms, audio player, and animations */
const apiBase = '/api';

function animateEntry() {
  const items = document.querySelectorAll('[data-animate]');
  items.forEach((item, index) => {
    gsap.from(item, {
      y: 30,
      opacity: 0,
      duration: 0.75,
      delay: index * 0.08,
      ease: 'power3.out'
    });
  });
}

function wireAuthForms() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const forgotForm = document.getElementById('forgotForm');

  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = {
        emailOrUsername: loginForm.identifier.value,
        password: loginForm.password.value
      };
      console.log('Login payload', payload);
      alert('Login demo active. Backend ready with API routes.');
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = {
        name: signupForm.name.value,
        username: signupForm.username.value,
        email: signupForm.email.value,
        password: signupForm.password.value
      };
      console.log('Signup payload', payload);
      alert('Sign up demo active. Connect backend API for full experience.');
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const payload = { email: forgotForm.email.value };
      console.log('Forgot password payload', payload);
      alert('Recovery link demo active. Check backend implementation.');
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  animateEntry();
  wireAuthForms();
});
