// اطلاعات دوره‌های آموزشی
const courses = [
    {
        id: 'c1',
        title: 'دوره جامع دیجیتال مارکتینگ',
        desc: 'آموزش صفر تا صد بازاریابی اینترنتی، سئو، ایمیل مارکتینگ و قیف فروش.',
        price: 2500000,
        icon: 'fa-chart-line'
    },
    {
        id: 'c2',
        title: 'بازاریابی و فروش در اینستاگرام',
        desc: 'استراتژی تولید محتوا، الگوریتم، تبلیغات و تبدیل فالوور به مشتری واقعی.',
        price: 1800000,
        icon: 'fa-bullhorn'
    },
    {
        id: 'c3',
        title: 'روانشناسی فروش و مذاکره',
        desc: 'تکنیک‌های متقاعدسازی مشتری، افزایش نرخ تبدیل و بستن قراردادهای بزرگ.',
        price: 1400000,
        icon: 'fa-handshake'
    }
];

// اطلاعات ابزارهای تولید محتوا
const tools = [
    {
        id: 't1',
        title: 'میکروفون یقه‌ای بی‌سیم حرفه‌ای',
        desc: 'مناسب ضبط ریلز، یوتیوب و پادکست با قابلیت حذف نویز محیط.',
        price: 1200000,
        icon: 'fa-microphone'
    },
    {
        id: 't2',
        title: 'پکیج ۵۰۰ قالب آماده اینستاگرام',
        desc: 'قالب‌های لایه‌باز پست، استوری و کاور ریلز با طراحی مدرن.',
        price: 450000,
        icon: 'fa-layer-group'
    },
    {
        id: 't3',
        title: 'رینگ‌لایت حرفه‌ای ۲۶ سانتی + سه‌پایه',
        desc: 'تنظیم نور گرم و سرد مناسب فیلم‌برداری و عکاسی محصول.',
        price: 950000,
        icon: 'fa-lightbulb'
    }
];

let cart = [];
let currentCourseId = null;

// نمایش دوره‌ها و ابزارها
function renderItems(items, containerId, isCourse) {
    const container = document.getElementById(containerId);
    container.innerHTML = items.map(item => `
        <div class="card">
            <div class="card-header">
                <i class="fas ${item.icon}"></i>
            </div>
            <div class="card-body">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.desc}</p>
                <div class="card-price">${item.price.toLocaleString('fa-IR')} تومان</div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="addToCart('${item.id}')">افزودن به سبد</button>
                    ${isCourse ? `<button class="btn btn-outline" onclick="openReviews('${item.id}', '${item.title}')">نظرات</button>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// مدیریت سبد خرید
function addToCart(id) {
    const allItems = [...courses, ...tools];
    const item = allItems.find(x => x.id === id);
    if (item) {
        cart.push(item);
        document.getElementById('cartCount').innerText = cart.length;
        alert(`«${item.title}» به سبد خرید اضافه شد.`);
    }
}

document.getElementById('cartBtn').onclick = () => {
    const cartItemsDiv = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="color:#9CA3AF; text-align:center;">سبد خرید شما خالی است.</p>';
        document.getElementById('cartTotalPrice').innerText = '0 تومان';
    } else {
        cartItemsDiv.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <span>${item.title}</span>
                <span>${item.price.toLocaleString('fa-IR')} تومان <i class="fas fa-trash" style="color:#FF2E63; cursor:pointer; margin-right:8px;" onclick="removeFromCart(${index})"></i></span>
            </div>
        `).join('');
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        document.getElementById('cartTotalPrice').innerText = total.toLocaleString('fa-IR') + ' تومان';
    }
    document.getElementById('cartModal').style.display = 'flex';
};

function removeFromCart(index) {
    cart.splice(index, 1);
    document.getElementById('cartCount').innerText = cart.length;
    document.getElementById('cartBtn').click();
}

function checkout() {
    if (cart.length === 0) return alert('سبد خرید خالی است!');
    alert('درگاه پرداخت در نسخه دمو غیرفعال است. برای سفارش می‌توانید از طریق شبکه‌های اجتماعی با ما در ارتباط باشید.');
}

// مدیریت سیستم نظرات (ذخیره در LocalStorage)
function getReviews(courseId) {
    const data = localStorage.getItem('reviews_' + courseId);
    return data ? JSON.parse(data) : [];
}

function openReviews(courseId, title) {
    currentCourseId = courseId;
    document.getElementById('reviewCourseTitle').innerText = 'نظرات: ' + title;
    renderReviews(courseId);
    document.getElementById('reviewModal').style.display = 'flex';
}

function renderReviews(courseId) {
    const reviews = getReviews(courseId);
    const list = document.getElementById('reviewsList');
    if (reviews.length === 0) {
        list.innerHTML = '<p style="color:#9CA3AF; text-align:center;">هنوز نظری ثبت نشده است. اولین نفر باشید!</p>';
        return;
    }
    list.innerHTML = reviews.map(r => `
        <div class="review-item">
            <div class="review-header">
                <strong>${r.name}</strong>
                <span>${'⭐'.repeat(r.rating)}</span>
            </div>
            <p>${r.comment}</p>
        </div>
    `).join('');
}

document.getElementById('reviewForm').onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('reviewerName').value;
    const rating = parseInt(document.getElementById('reviewerRating').value);
    const comment = document.getElementById('reviewerComment').value;

    const reviews = getReviews(currentCourseId);
    reviews.unshift({ name, rating, comment });
    localStorage.setItem('reviews_' + currentCourseId, JSON.stringify(reviews));

    e.target.reset();
    renderReviews(currentCourseId);
};

// بستن مودال‌ها
document.getElementById('closeReviewModal').onclick = () => {
    document.getElementById('reviewModal').style.display = 'none';
};
document.getElementById('closeCartModal').onclick = () => {
    document.getElementById('cartModal').style.display = 'none';
};

// اجرای اولیه
renderItems(courses, 'coursesGrid', true);
renderItems(tools, 'toolsGrid', false);
