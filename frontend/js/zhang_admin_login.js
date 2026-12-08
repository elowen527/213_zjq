// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 后台登录脚本：验证码、管理员角色校验
 */
(function () {
  'use strict';

  var zhangForm = document.getElementById('zhang_admin_login_form');
  var zhangUsername = document.getElementById('zhang_admin_username');
  var zhangPassword = document.getElementById('zhang_admin_password');
  var zhangCaptcha = document.getElementById('zhang_admin_captcha');
  var zhangCaptchaImg = document.getElementById('zhang_admin_captcha_img');
  var zhangSubmit = document.getElementById('zhang_admin_login_submit');
  var zhangRemember = document.getElementById('zhang_admin_remember');
  var zhangRememberKey = 'zhang_remember_admin';
  var zhangCaptchaId = '';

  var zhangCurrent = zhangGetUser();
  if (zhangGetToken() && zhangCurrent && zhangCurrent.role === 'admin') {
    window.location.href = 'dashboard.html';
  }

  function zhangSetError(zhangField, zhangMessage) {
    var zhangInput = document.getElementById('zhang_admin_' + zhangField);
    var zhangError = document.getElementById('zhang_admin_' + zhangField + '_error');
    zhangError.textContent = zhangMessage || '';
    zhangInput.classList.toggle('zhang_input_error', Boolean(zhangMessage));
  }

  function zhangRefreshCaptcha() {
    zhangCaptchaId = 'a_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    zhangCaptchaImg.src = '/api/user/captcha?id=' + encodeURIComponent(zhangCaptchaId) + '&t=' + Date.now();
    zhangCaptcha.value = '';
  }

  zhangCaptchaImg.addEventListener('click', zhangRefreshCaptcha);

  zhangForm.addEventListener('submit', async function (zhangEvent) {
    zhangEvent.preventDefault();
    var zhangOk = true;
    if (!zhangUsername.value.trim()) {
      zhangSetError('username', '请输入管理员账号');
      zhangOk = false;
    } else {
      zhangSetError('username', '');
    }
    if (!zhangPassword.value) {
      zhangSetError('password', '请输入密码');
      zhangOk = false;
    } else {
      zhangSetError('password', '');
    }
    if (!/^[A-Za-z0-9]{4}$/.test(zhangCaptcha.value.trim())) {
      zhangSetError('captcha', '请输入 4 位验证码');
      zhangOk = false;
    } else {
      zhangSetError('captcha', '');
    }
    if (!zhangOk) {
      return;
    }

    zhangSubmit.disabled = true;
    zhangSubmit.textContent = '登录中…';
    var zhangResult = await zhangFetch('/api/user/login', {
      method: 'POST',
      body: {
        username: zhangUsername.value.trim(),
        password: zhangPassword.value,
        captchaId: zhangCaptchaId,
        captchaCode: zhangCaptcha.value.trim()
      }
    });

    if (zhangResult.code !== 0) {
      zhangToast(zhangResult.msg, 'error');
      zhangRefreshCaptcha();
      zhangSubmit.disabled = false;
      zhangSubmit.textContent = '登录后台';
      return;
    }

    if (zhangResult.data.user.role !== 'admin') {
      zhangClearAuth();
      zhangToast('该账号不是管理员，无法登录后台', 'error');
      zhangRefreshCaptcha();
      zhangSubmit.disabled = false;
      zhangSubmit.textContent = '登录后台';
      return;
    }

    zhangSetToken(zhangResult.data.token);
    zhangSetUser(zhangResult.data.user);
    if (zhangRemember.checked) {
      zhangSaveRemember(zhangRememberKey, zhangUsername.value.trim(), zhangPassword.value);
    } else {
      zhangClearRemember(zhangRememberKey);
    }
    zhangToast('登录成功，正在进入后台', 'success');
    setTimeout(function () {
      window.location.href = 'dashboard.html';
    }, 500);
  });

  var zhangSaved = zhangGetRemember(zhangRememberKey);
  if (zhangSaved) {
    zhangUsername.value = zhangSaved.username;
    zhangPassword.value = zhangSaved.password;
    zhangRemember.checked = true;
  }
  zhangRefreshCaptcha();
})();
