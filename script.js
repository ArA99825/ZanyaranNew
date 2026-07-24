// حالت روز/شب
const htmlEl = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function applyTheme(mode) {
  htmlEl.setAttribute('data-theme', mode);
  if (themeBtn) themeBtn.textContent = mode === 'light' ? '🌙' : '☀️';
}

const savedTheme = localStorage.getItem('zani-theme');
if (savedTheme) {
  applyTheme(savedTheme);
} else {
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('zani-theme', next);
  });
}

// منوی همبرگری
const menuBtn = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// نشانه‌گذاری لینک صفحه فعلی
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// انیمیشن fade برای کارت‌ها هنگام ورود به دید
const cards = document.querySelectorAll('.card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => observer.observe(card));
} else {
  cards.forEach(card => card.classList.add('visible'));
}

// آکاردئون
document.querySelectorAll('.accordion-item').forEach(item => {
  const btn = item.querySelector('.accordion-button');
  btn.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

// ابزار بررسی قدرت رمز عبور
const pwInput = document.getElementById('pwInput');
const pwFill = document.getElementById('pwFill');
const pwResult = document.getElementById('pwResult');

if (pwInput && pwFill && pwResult) {
  pwInput.addEventListener('input', () => {
    const value = pwInput.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[a-z]/.test(value)) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^a-zA-Z0-9]/.test(value)) score++;

    if (value.length === 0) {
      pwFill.style.width = '0%';
      pwResult.textContent = '';
      return;
    }

    const percent = (score / 5) * 100;
    pwFill.style.width = percent + '%';

    if (score <= 2) {
      pwFill.style.background = 'var(--red)';
      pwResult.textContent = 'ضعیف — طول را بیشتر کن و از حروف بزرگ، عدد و نماد استفاده کن.';
    } else if (score <= 4) {
      pwFill.style.background = 'var(--yellow)';
      pwResult.textContent = 'متوسط — یکی دو ویژگی دیگه اضافه کن تا قوی‌تر بشه.';
    } else {
      pwFill.style.background = 'var(--green)';
      pwResult.textContent = 'قوی — این رمز عبور معیارهای اصلی امنیت رو داره.';
    }
  });
}

// آزمون تشخیص فیشینگ
const phishingQuestions = [
  { text: 'ایمیل: «حساب بانکی شما مسدود شده! برای فعال‌سازی روی این لینک کلیک کن: bank-secure-login.ir»', isFake: true },
  { text: 'پیامک: «کد تایید شما برای ورود به اینستاگرام: ۴۸۲۹۱۷. این کد را با کسی به اشتراک نگذارید.»', isFake: false },
  { text: 'پیام: «تبریک! شما برنده آیفون ۱۵ شدید. برای دریافت جایزه اطلاعات کارت بانکی خود را وارد کنید.»', isFake: true },
  { text: 'ایمیل از طرف مدرسه: «برنامه امتحانات نوبت دوم در سایت رسمی مدرسه قرار گرفت.»', isFake: false },
  { text: 'پیام: «دوستت یک عکس خصوصی از تو فرستاده، برای دیدنش وارد این لینک شو و رمز اینستاگرامت رو بزن.»', isFake: true }
];

const quizMessage = document.getElementById('quizMessage');
const quizRealBtn = document.getElementById('quizReal');
const quizFakeBtn = document.getElementById('quizFake');
const quizFeedback = document.getElementById('quizFeedback');
const quizScoreEl = document.getElementById('quizScore');

if (quizMessage && quizRealBtn && quizFakeBtn) {
  let quizIndex = 0;
  let quizScore = 0;

  function showQuestion() {
    if (quizIndex >= phishingQuestions.length) {
      quizMessage.textContent = 'آزمون تمام شد!';
      quizRealBtn.disabled = true;
      quizFakeBtn.disabled = true;
      quizScoreEl.textContent = `امتیاز شما: ${quizScore} از ${phishingQuestions.length}`;
      return;
    }
    quizMessage.textContent = phishingQuestions[quizIndex].text;
    quizFeedback.textContent = '';
    quizFeedback.className = 'quiz-feedback';
  }

  function checkAnswer(userSaysFake) {
    if (quizIndex >= phishingQuestions.length) return;
    const correct = phishingQuestions[quizIndex].isFake === userSaysFake;
    if (correct) {
      quizScore++;
      quizFeedback.textContent = 'درسته! تشخیص خوبی بود.';
      quizFeedback.className = 'quiz-feedback correct';
    } else {
      quizFeedback.textContent = 'اشتباه بود، دفعه بعد دقت کن.';
      quizFeedback.className = 'quiz-feedback wrong';
    }
    quizIndex++;
    setTimeout(showQuestion, 1200);
  }

  quizFakeBtn.addEventListener('click', () => checkAnswer(true));
  quizRealBtn.addEventListener('click', () => checkAnswer(false));

  showQuestion();
}

// امتیازدهی به سایت
const starButtons = document.querySelectorAll('.stars button');
const ratingThanks = document.getElementById('ratingThanks');

if (starButtons.length > 0) {
  const savedRating = localStorage.getItem('zani-rating');

  function paintStars(value) {
    starButtons.forEach(btn => {
      const starValue = Number(btn.dataset.value);
      btn.classList.toggle('filled', starValue <= value);
    });
  }

  if (savedRating) {
    paintStars(Number(savedRating));
    if (ratingThanks) ratingThanks.textContent = 'ممنون از نظرت!';
  }

  starButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const value = Number(btn.dataset.value);
      paintStars(value);
      localStorage.setItem('zani-rating', value);
      if (ratingThanks) ratingThanks.textContent = 'ممنون از نظرت!';
    });

    btn.addEventListener('mouseenter', () => {
      paintStars(Number(btn.dataset.value));
    });
  });

  const starsWrap = document.querySelector('.stars');
  if (starsWrap) {
    starsWrap.addEventListener('mouseleave', () => {
      paintStars(Number(localStorage.getItem('zani-rating')) || 0);
    });
  }
}
