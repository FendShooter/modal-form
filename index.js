'use strict';

const signUpBtn = document.querySelector('.signup-btn');
const loginBtn = document.querySelector('.login-btn');
const signUpCloseBtn = document.querySelector('.signup-x');
const loginCloseBtn = document.querySelector('.login-x');

const signUpModal = document.querySelector('.signup-form-wrapper');
const loginModal = document.querySelector('.login-form-wrapper');

signUpBtn.addEventListener('click', () => {
  signUpModal.classList.add('display');
  loginModal.classList.remove('display');
});
loginBtn.addEventListener('click', () => {
  loginModal.classList.add('display');
  signUpModal.classList.remove('display');
});

signUpCloseBtn.addEventListener('click', () => {
  signUpModal.classList.remove('display');
});
loginCloseBtn.addEventListener('click', () => {
  loginModal.classList.remove('display');
});
