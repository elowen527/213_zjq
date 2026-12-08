// 姓名：张钧乔| 学号：24002100213 | 时间：2026-12-07 | 大模型：DeepSeek-V4.1-Flash

/**
 * 登录页脚本：表单校验、图形验证码、token 保存与跳转
 */
(function () {
  'use strict';

  var zhangForm = document.getElementById('zhang_login_form');
  var zhangUsernameInput = document.getElementById('zhang_login_username');
  var zhangPasswordInput = document.getElementById('zhang_login_password');
  var zhangCaptchaInput = document.getElementById('zhang_login_captcha');
  var zhangCaptchaImg = document.getElementById('zhang_captcha_img');
  var zhangSubmit = document.getElementById('zhang_login_submit');
  var zhangRemember = document.getElementById('zhang_login_remember');
  var zhangRememberKey = 'zhang_remember_login';
  var zhangCaptchaId = '';

  function zhangSetError(zhangField, zhangMessage) {
    var zhangInput = document.getElementById('zhang_login_' + zhangField);
    var zhangError = document.getElementById('zhang_login_' + zhangField + '_error');
    zhangError.textContent = zhangMessage || '';
    zhangInput.classList.toggle('zhang_input_error', Boolean(zhangMessage));
  }

  function zhangRefreshCaptcha() {
    zhangCaptchaId = 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    zhangCaptchaImg.src = '/api/user/captcha?id=' + encodeURIComponent(zhangCaptchaId) + '&t=' + Date.now();
    zhangCaptchaInput.value = '';
  }

  zhangCaptchaImg.addEventListener('click', zhangRefreshCaptcha);

  function zhangValidate() {
    var zhangOk = true;
    if (!zhangUsernameInput.value.trim()) {
      zhangSetError('username', '请输入用户名');
      zhangOk = false;
    } else {
      zhangSetError('username', '');
    }
    if (!zhangPasswordInput.value) {
      zhangSetError('password', '请输入密码');
      zhangOk = false;
    } else if (zhangPasswordInput.value.length < 6) {
      zhangSetError('password', '密码至少 6 位');
      zhangOk = false;
    } else {
      zhangSetError('password', '');
    }
    if (!/^[A-Za-z0-9]{4}$/.test(zhangCaptchaInput.value.trim())) {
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
    zhangSubmit.textContent = '登录中…';
    var zhangResult = await zhangFetch('/api/user/login', {
      method: 'POST',
      body: {
        username: zhangUsernameInput.value.trim(),
        password: zhangPasswordInput.value,
        captchaId: zhangCaptchaId,
        captchaCode: zhangCaptchaInput.value.trim()
      }
    });

    if (zhangResult.code === 0) {
      zhangSetToken(zhangResult.data.token);
      zhangSetUser(zhangResult.data.user);
      if (zhangRemember.checked) {
        zhangSaveRemember(zhangRememberKey, zhangUsernameInput.value.trim(), zhangPasswordInput.value);
      } else {
        zhangClearRemember(zhangRememberKey);
      }
      zhangToast('登录成功，欢迎回来 ' + zhangResult.data.user.nickname, 'success');
      var zhangRedirect = zhangGetQuery('redirect');
      var zhangTarget = zhangRedirect
        ? decodeURIComponent(zhangRedirect)
        : (zhangResult.data.user.role === 'admin' ? 'admin/dashboard.html' : 'index.html');
      setTimeout(function () {
        window.location.href = zhangTarget;
      }, 600);
    } else {
      zhangToast(zhangResult.msg, 'error');
      zhangSetError('captcha', '');
      zhangRefreshCaptcha();
      zhangSubmit.disabled = false;
      zhangSubmit.textContent = '登 录';
    }
  });

  var zhangSaved = zhangGetRemember(zhangRememberKey);
  if (zhangSaved) {
    zhangUsernameInput.value = zhangSaved.username;
    zhangPasswordInput.value = zhangSaved.password;
    zhangRemember.checked = true;
  }
  zhangRefreshCaptcha();
})();
