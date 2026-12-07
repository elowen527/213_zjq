// 姓名：张钧乔| 学号：24002100213 | 时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash

/**
 * 首页 canvas 背景动画：粒子漂浮 + 邻近连线 + 鼠标吸附
 */
(function () {
  'use strict';

  var zhangCanvas = document.getElementById('zhang_canvas_bg');
  if (!zhangCanvas) {
    return;
  }

  var zhangCtx = zhangCanvas.getContext('2d');
  var zhangParticles = [];
  var zhangWidth = 0;
  var zhangHeight = 0;
  var zhangLocal = zhangCanvas.classList.contains('zhang_canvas_hero');
  var zhangHost = zhangCanvas.parentElement;
  var zhangRatio = Math.min(window.devicePixelRatio || 1, 2);
  var zhangMouse = { x: null, y: null };
  var zhangLinkDistance = 130;
  var zhangAnimationId = null;

  /**
   * 根据容器（首页为轮播容器，其余为窗口）调整画布
   */
  function zhangResize() {
    zhangWidth = zhangLocal ? zhangHost.clientWidth : window.innerWidth;
    zhangHeight = zhangLocal ? zhangHost.clientHeight : window.innerHeight;
    zhangCanvas.width = zhangWidth * zhangRatio;
    zhangCanvas.height = zhangHeight * zhangRatio;
    zhangCtx.setTransform(zhangRatio, 0, 0, zhangRatio, 0, 0);
  }

  /**
   * 创建单个粒子
   */
  function zhangCreateParticle() {
    return {
      x: Math.random() * zhangWidth,
      y: Math.random() * zhangHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.6 + 0.8
    };
  }

  /**
   * 初始化粒子数量（随屏幕面积变化）
   */
  function zhangInitParticles() {
    var zhangCount = Math.min(Math.round((zhangWidth * zhangHeight) / 14000), 120);
    zhangParticles = [];
    for (var zhangI = 0; zhangI < zhangCount; zhangI++) {
      zhangParticles.push(zhangCreateParticle());
    }
  }

  /**
   * 绘制一帧
   */
  function zhangDrawFrame() {
    zhangCtx.clearRect(0, 0, zhangWidth, zhangHeight);

    for (var zhangI = 0; zhangI < zhangParticles.length; zhangI++) {
      var zhangParticle = zhangParticles[zhangI];

      zhangParticle.x += zhangParticle.vx;
      zhangParticle.y += zhangParticle.vy;

      if (zhangParticle.x < 0 || zhangParticle.x > zhangWidth) {
        zhangParticle.vx *= -1;
      }
      if (zhangParticle.y < 0 || zhangParticle.y > zhangHeight) {
        zhangParticle.vy *= -1;
      }

      zhangCtx.beginPath();
      zhangCtx.arc(zhangParticle.x, zhangParticle.y, zhangParticle.radius, 0, Math.PI * 2);
      zhangCtx.fillStyle = 'rgba(255, 122, 160, 0.75)';
      zhangCtx.fill();
    }

    // 粒子之间连线
    for (var zhangJ = 0; zhangJ < zhangParticles.length; zhangJ++) {
      for (var zhangK = zhangJ + 1; zhangK < zhangParticles.length; zhangK++) {
        var zhangA = zhangParticles[zhangJ];
        var zhangB = zhangParticles[zhangK];
        var zhangDx = zhangA.x - zhangB.x;
        var zhangDy = zhangA.y - zhangB.y;
        var zhangDistance = Math.sqrt(zhangDx * zhangDx + zhangDy * zhangDy);

        if (zhangDistance < zhangLinkDistance) {
          zhangCtx.beginPath();
          zhangCtx.moveTo(zhangA.x, zhangA.y);
          zhangCtx.lineTo(zhangB.x, zhangB.y);
          zhangCtx.strokeStyle = 'rgba(255, 255, 255, ' + (0.16 * (1 - zhangDistance / zhangLinkDistance)) + ')';
          zhangCtx.lineWidth = 1;
          zhangCtx.stroke();
        }
      }
    }

    // 鼠标与粒子连线
    if (zhangMouse.x !== null && zhangMouse.y !== null) {
      for (var zhangM = 0; zhangM < zhangParticles.length; zhangM++) {
        var zhangPoint = zhangParticles[zhangM];
        var zhangMx = zhangPoint.x - zhangMouse.x;
        var zhangMy = zhangPoint.y - zhangMouse.y;
        var zhangMouseDistance = Math.sqrt(zhangMx * zhangMx + zhangMy * zhangMy);

        if (zhangMouseDistance < 180) {
          zhangCtx.beginPath();
          zhangCtx.moveTo(zhangPoint.x, zhangPoint.y);
          zhangCtx.lineTo(zhangMouse.x, zhangMouse.y);
          zhangCtx.strokeStyle = 'rgba(255, 46, 99, ' + (0.4 * (1 - zhangMouseDistance / 180)) + ')';
          zhangCtx.lineWidth = 1;
          zhangCtx.stroke();
        }
      }
    }

    zhangAnimationId = window.requestAnimationFrame(zhangDrawFrame);
  }

  window.addEventListener('resize', function () {
    zhangResize();
    zhangInitParticles();
  });

  window.addEventListener('mousemove', function (zhangEvent) {
    var zhangRect = zhangLocal ? zhangHost.getBoundingClientRect() : { left: 0, top: 0 };
    zhangMouse.x = zhangEvent.clientX - zhangRect.left;
    zhangMouse.y = zhangEvent.clientY - zhangRect.top;
  });

  window.addEventListener('mouseout', function () {
    zhangMouse.x = null;
    zhangMouse.y = null;
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      window.cancelAnimationFrame(zhangAnimationId);
    } else {
      zhangAnimationId = window.requestAnimationFrame(zhangDrawFrame);
    }
  });

  zhangResize();
  zhangInitParticles();
  zhangDrawFrame();
})();
