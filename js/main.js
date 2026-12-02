// 汉堡菜单切换
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

// 当前页导航高亮
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-menu a').forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPage) link.classList.add('active');
});

// 联系表单简单校验（静态演示，不发起真实请求）
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if (!name || !email || !message) {
      alert('请填写姓名、邮箱和留言内容');
      return;
    }
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(email)) {
      alert('请输入有效的邮箱地址');
      return;
    }
    alert('提交成功！我们会尽快与您联系。');
    contactForm.reset();
  });
}

const cursor = document.querySelector('.cursor')
window.addEventListener('mousemove', (e)=>{
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration:0.06
  })
})