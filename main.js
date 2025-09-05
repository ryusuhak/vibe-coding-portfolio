// DOM 요소들
const container = document.querySelector('.container');
const header = document.querySelector('.header');
const portfolioTitle = document.querySelector('.portfolio-title');
const yellowBox = document.querySelector('.yellow-box');
const imagePlaceholder = document.querySelector('.image-placeholder');
const floatingDots = document.querySelectorAll('.floating-dot');

// 페이지 로드 시 초기 애니메이션
window.addEventListener('load', () => {
    // 헤더 요소들 순차적 애니메이션
    setTimeout(() => {
        header.classList.add('fade-in');
    }, 100);
    
    setTimeout(() => {
        yellowBox.classList.add('slide-in-left');
    }, 300);
    
    setTimeout(() => {
        document.querySelector('.header-right').classList.add('slide-in-right');
    }, 500);
    
    setTimeout(() => {
        portfolioTitle.classList.add('fade-in');
    }, 700);
    
    setTimeout(() => {
        imagePlaceholder.classList.add('fade-in');
    }, 900);
});

// 마우스 움직임에 따른 패럴랙스 효과
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    // 플로팅 도트들의 움직임
    floatingDots.forEach((dot, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 20;
        const y = (mouseY - 0.5) * speed * 20;
        dot.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    // 포트폴리오 제목의 미세한 움직임
    const titleX = (mouseX - 0.5) * 10;
    const titleY = (mouseY - 0.5) * 5;
    portfolioTitle.style.transform = `translate(${titleX}px, ${titleY}px)`;
    
    // 이미지 플레이스홀더의 움직임
    const imageX = (mouseX - 0.5) * 5;
    const imageY = (mouseY - 0.5) * 3;
    imagePlaceholder.style.transform = `translate(${imageX}px, ${imageY}px)`;
});

// 스크롤 효과
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// 스크롤 리빌 요소들 관찰
document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});

// 클릭 효과
document.addEventListener('click', (e) => {
    createRippleEffect(e.clientX, e.clientY);
});

function createRippleEffect(x, y) {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.background = '#FFD700';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1000';
    ripple.style.animation = 'ripple 0.6s ease-out forwards';
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 키보드 인터랙션
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case ' ':
            e.preventDefault();
            // 스페이스바로 색상 테마 변경
            changeColorTheme();
            break;
        case 'Enter':
            // 엔터키로 애니메이션 재시작
            restartAnimations();
            break;
        case 'ArrowUp':
            // 위쪽 화살표로 포트폴리오 제목 크기 변경
            togglePortfolioSize();
            break;
    }
});

let currentTheme = 0;
const themes = [
    { name: 'Original', primary: '#FFD700', secondary: '#000000' },
    { name: 'Blue', primary: '#4A90E2', secondary: '#2C3E50' },
    { name: 'Green', primary: '#7ED321', secondary: '#2C3E50' },
    { name: 'Purple', primary: '#9013FE', secondary: '#2C3E50' }
];

function changeColorTheme() {
    currentTheme = (currentTheme + 1) % themes.length;
    const theme = themes[currentTheme];
    
    // CSS 변수 업데이트
    document.documentElement.style.setProperty('--primary-color', theme.primary);
    document.documentElement.style.setProperty('--secondary-color', theme.secondary);
    
    // 요소들 색상 변경
    document.querySelectorAll('.yellow-box').forEach(el => {
        el.style.backgroundColor = theme.primary;
    });
    
    document.querySelectorAll('.yellow-square').forEach(el => {
        el.style.backgroundColor = theme.primary;
    });
    
    document.querySelectorAll('.floating-dot').forEach(el => {
        el.style.backgroundColor = theme.primary;
    });
    
    showThemeNotification(theme.name);
}

function togglePortfolioSize() {
    portfolioTitle.classList.toggle('large-title');
    
    // CSS 클래스 추가
    if (!document.querySelector('#portfolio-size-style')) {
        const style = document.createElement('style');
        style.id = 'portfolio-size-style';
        style.textContent = `
            .portfolio-title.large-title {
                font-size: 10rem !important;
                color: #FFD700 !important;
            }
        `;
        document.head.appendChild(style);
    }
}

function restartAnimations() {
    // 모든 애니메이션 요소들 재시작
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    animatedElements.forEach(element => {
        element.style.animation = 'none';
        element.offsetHeight; // 강제 리플로우
        element.style.animation = null;
    });
    
    // 플로팅 도트들 재시작
    floatingDots.forEach(dot => {
        dot.style.animation = 'none';
        dot.offsetHeight;
        dot.style.animation = 'float 6s ease-in-out infinite';
    });
}

function showThemeNotification(themeName) {
    const notification = document.createElement('div');
    notification.textContent = `테마 변경: ${themeName}`;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = 'rgba(0, 0, 0, 0.8)';
    notification.style.color = 'white';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    notification.style.fontSize = '14px';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(notification);
    
    // 페이드 인
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);
    
    // 페이드 아웃 후 제거
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// 터치 디바이스 지원
let touchStartY = 0;
let touchStartX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
    touchStartX = e.touches[0].clientX;
});

document.addEventListener('touchmove', (e) => {
    const touchY = e.touches[0].clientY;
    const touchX = e.touches[0].clientX;
    const deltaY = touchY - touchStartY;
    const deltaX = touchX - touchStartX;
    
    // 터치 움직임에 따른 미세한 패럴랙스 효과
    floatingDots.forEach((dot, index) => {
        const speed = (index + 1) * 0.1;
        const x = deltaX * speed;
        const y = deltaY * speed * 0.5;
        dot.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// 리사이즈 이벤트 처리
window.addEventListener('resize', () => {
    // 모바일/데스크톱 전환 시 애니메이션 재조정
    restartAnimations();
});

// 성능 최적화를 위한 애니메이션 프레임 제어
let animationId;
function animate() {
    // 부드러운 애니메이션을 위한 requestAnimationFrame 사용
    animationId = requestAnimationFrame(animate);
}

// 페이지가 보이지 않을 때 애니메이션 일시정지
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        cancelAnimationFrame(animationId);
    } else {
        animate();
    }
});

// 초기 애니메이션 시작
animate();

// 환영 메시지
setTimeout(() => {
    showThemeNotification('환영합니다! 스페이스바: 테마 변경, 엔터키: 애니메이션 재시작, 위쪽 화살표: 제목 크기 변경');
}, 2000);

// 페이지 전환 함수들
function showPortfolio() {
    const portfolioPage = document.querySelector('.container');
    const aboutPage = document.querySelector('.about-page');
    const navBtns = document.querySelectorAll('.nav-btn');
    
    if (portfolioPage) portfolioPage.style.display = 'block';
    if (aboutPage) aboutPage.style.display = 'none';
    
    navBtns.forEach(btn => btn.classList.remove('active'));
    if (navBtns[0]) navBtns[0].classList.add('active');
}

function showAbout() {
    const portfolioPage = document.querySelector('.container');
    const aboutPage = document.querySelector('.about-page');
    const navBtns = document.querySelectorAll('.nav-btn');
    
    if (portfolioPage) portfolioPage.style.display = 'none';
    if (aboutPage) aboutPage.style.display = 'block';
    
    navBtns.forEach(btn => btn.classList.remove('active'));
    if (navBtns[1]) navBtns[1].classList.add('active');
}

// 초기 설정 - Portfolio 페이지가 기본으로 보이도록
document.addEventListener('DOMContentLoaded', () => {
    showPortfolio();
});
