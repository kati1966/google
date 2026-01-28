document.addEventListener('DOMContentLoaded', function() {
  // 1. انتخاب عناصر مهم
  const searchInput = document.querySelector('.search_box');
  const googleSearchBtn = document.querySelector('.search_google[value="جستجوی Google"]');
  const luckyBtn = document.querySelector('.search_google[value="احساس خوش‌بختی می‌کنم!"]');
  
  // 2. تابع اصلی برای انجام جستجو
  function performSearch(query, isLucky = false) {
    // تبدیل کاراکترهای خاص به فرمت URL
    const encodedQuery = encodeURIComponent(query);
    
    // ساخت URL با پارامترهای صحیح
    const baseUrl = 'https://www.google.com/search';
    const params = new URLSearchParams({ q: encodedQuery });
    
    if (isLucky) {
      params.append('btnI', '1'); // برای دکمه "احساس خوش‌بختی"
    }
    
    // هدایت به صفحه جستجو
    window.location.href = `${baseUrl}?${params.toString()}`;
  }

  // 3. هندلر برای دکمه جستجوی گوگل
  googleSearchBtn.addEventListener('click', function() {
    performSearch(searchInput.value);
  });

  // 4. هندلر برای دکمه "احساس خوش‌بختی"
  luckyBtn.addEventListener('click', function() {
    performSearch(searchInput.value, true);
  });

  // 5. هندلر برای فشردن کلید Enter
  searchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
      performSearch(searchInput.value);
    }
  });

  // 6. بهبود تجربه کاربری (پیش‌فرض)
  searchInput.addEventListener('focus', function() {
    this.placeholder = '';
  });
  
  searchInput.addEventListener('blur', function() {
    if (!this.value) {
      this.placeholder = 'جستجو کنید...';
    }
  });
});

// پیشنهادات جستجو (برای نمایش نمونه)
const suggestions = [
  'برنامه‌نویسی', 
  'طراحی سایت', 
  'آموزش فارسی', 
  'پروژه‌های گیت‌ها',
  'طراحی رابط کاربری'
];

searchInput.addEventListener('input', function() {
  const container = document.querySelector('.search-suggestions');
  if (!container) {
    const newContainer = document.createElement('div');
    newContainer.className = 'search-suggestions';
    document.querySelector('.search').appendChild(newContainer);
  }
  
  // حذف پیشنهادات قبلی
  document.querySelectorAll('.search-suggestions div').forEach(el => el.remove());
  
  // نمایش پیشنهادات جدید
  if (this.value.length > 1) {
    suggestions
      .filter(sug => sug.toLowerCase().includes(this.value.toLowerCase()))
      .forEach(sug => {
        const suggestion = document.createElement('div');
        suggestion.className = 'suggestion-item';
        suggestion.textContent = sug;
        suggestion.addEventListener('click', () => {
          this.value = sug;
          performSearch(sug);
        });
        document.querySelector('.search-suggestions').appendChild(suggestion);
      });
  }
});