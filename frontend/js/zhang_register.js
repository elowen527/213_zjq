// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 注册页脚本：用户名唯一校验、密码强度、确认密码、验证码
 */
(function () {
  'use strict';

  var zhangForm = document.getElementById('zhang_register_form');
  var zhangUsername = document.getElementById('zhang_register_username');
  var zhangNickname = document.getElementById('zhang_register_nickname');
  var zhangPassword = document.getElementById('zhang_register_password');
  var zhangConfirm = document.getElementById('zhang_register_confirm');
  var zhangEmail = document.getElementById('zhang_register_email');
  var zhangPhone = document.getElementById('zhang_register_phone');
  var zhangCaptcha = document.getElementById('zhang_register_captcha');
  var zhangCaptchaImg = document.getElementById('zhang_captcha_img');
  var zhangSubmit = document.getElementById('zhang_register_submit');
  var zhangStrengthBar = document.getElementById('zhang_strength_bar');
  var zhangCaptchaId = '';

  function zhangSetError(zhangField, zhangMessage) {
    var zhangInput = document.getElementById('zhang_register_' + zhangField);
    var zhangError = document.getElementById('zhang_register_' + zhangField + '_error');
    zhangError.textContent = zhangMessage || '';
    zhangInput.classList.toggle('zhang_input_error', Boolean(zhangMessage));
  }

  function zhangRefreshCaptcha() {
    zhangCaptchaId = 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    zhangCaptchaImg.src = '/api/user/captcha?id=' + encodeURIComponent(zhangCaptchaId) + '&t=' + Date.now();
    zhangCaptcha.value = '';
  }

  zhangCaptchaImg.addEventListener('click', zhangRefreshCaptcha);

  zhangPassword.addEventListener('input', function () {
    var zhangValue = zhangPassword.value;
    var zhangScore = 0;
    if (zhangValue.length >= 6) {
      zhangScore = 1;
    }
    if (zhangValue.length >= 10) {
      zhangScore = 2;
    }
    if (zhangValue.length >= 10 && /[A-Za-z]/.test(zhangValue) && /\d/.test(zhangValue)) {
      zhangScore = 3;
    }
    var zhangWidths = ['0%', '33%', '66%', '100%'];
    var zhangColors = ['#ddd', '#ff4d4f', '#ffb400', '#1a9c5b'];
    zhangStrengthBar.style.width = zhangWidths[zhangScore];
    zhangStrengthBar.style.background = zhangColors[zhangScore];
  });

  function zhangValidate() {
    var zhangOk = true;

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(zhangUsername.value.trim())) {
      zhangSetError('username', '用户名需为 3-20 位字母、数字或下划线');
      zhangOk = false;
    } else {
      zhangSetError('username', '');
    }

    if (zhangNickname.value.trim().length > 20) {
      zhangSetError('nickname', '昵称不能超过 20 个字符');
      zhangOk = false;
    } else {
      zhangSetError('nickname', '');
    }

    if (zhangPassword.value.length < 6 || zhangPassword.value.length > 30) {
      zhangSetError('password', '密码长度需为 6-30 位');
      zhangOk = false;
    } else {
      zhangSetError('password', '');
    }

    if (zhangConfirm.value !== zhangPassword.value) {
      zhangSetError('confirm', '两次输入的密码不一致');
      zhangOk = false;
    } else {
      zhangSetError('confirm', '');
    }

    if (zhangEmail.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(zhangEmail.value)) {
      zhangSetError('email', '邮箱格式不正确');
      zhangOk = false;
    } else {
      zhangSetError('email', '');
    }

    if (zhangPhone.value && !/^1\d{10}$/.test(zhangPhone.value)) {
      zhangSetError('phone', '请输入 11 位手机号');
      zhangOk = false;
    } else {
      zhangSetError('phone', '');
    }

    if (!/^[A-Za-z0-9]{4}$/.test(zhangCaptcha.value.trim())) {
      zhangSetError('captcha', '请输入 4 位图形验证码');
      zhangOk = false;
    } else {
      zhangSetError('captcha', '');
    }

    return zhangOk;
  }

  zhangForm.addEventListener('submit', async function (zhangEvent) {
    zhangEvent.preventDefault();
    if (!zhangValidate()) {
      return;
    }

    zhangSubmit.disabled = true;
    zhangSubmit.textContent = '注册中…';
    var zhangResult = await zhangFetch('/api/user/register', {
      method: 'POST',
      body: {
        username: zhangUsername.value.trim(),
        nickname: zhangNickname.value.trim(),
        password: zhangPassword.value,
        email: zhangEmail.value.trim(),
        phone: zhangPhone.value.trim(),
        captchaId: zhangCaptchaId,
        captchaCode: zhangCaptcha.value.trim()
      }
    });

    if (zhangResult.code === 0) {
      zhangSetToken(zhangResult.data.token);
      zhangSetUser(zhangResult.data.user);
      zhangToast('注册成功，已自动登录', 'success');
      setTimeout(function () {
        window.location.href = 'index.html';
      }, 700);
    } else {
      zhangToast(zhangResult.msg, 'error');
      zhangRefreshCaptcha();
      zhangSubmit.disabled = false;
      zhangSubmit.textContent = '注 册';
    }
  });

  zhangRefreshCaptcha();
})();
