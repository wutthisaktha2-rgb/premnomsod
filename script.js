const translations = {
    th: {
        nav_home: "หน้าแรก",
        nav_about: "บรรยากาศร้าน",
        nav_menu: "เมนูแนะนำ",
        nav_contact: "ติดต่อเรา",
        hero_title: "เปรมนมสด",
        hero_desc: "คาเฟ่นมสดแท้ 100% และของหวานแสนละมุน<br>เติมเต็มความสุขในทุกคำที่ได้ลิ้มลอง",
        hero_btn: "ดูเมนูของเรา",
        about_title: "บรรยากาศร้าน",
        about_desc: "มุมพักผ่อนแสนอบอุ่นในสไตล์มินิมอล ให้คุณได้ผ่อนคลายและเพลิดเพลินกับนมสดและขนมปังแสนอร่อย",
        menu_title: "เมนูแนะนำ",
        menu_desc: "คัดสรรวัตถุดิบคุณภาพ เพื่อรสชาติที่ลงตัว ทั้งนมสด ขนมปังปิ้ง และของหวานอีกมากมาย",
        menu_1_title: "ขนมปังปิ้งเนยนม",
        menu_2_title: "โทสต์สังขยาใบเตย",
        menu_3_title: "นมสดคาราเมลเย็น",
        menu_4_title: "ปังปิ้งแยมสตรอว์เบอร์รี",
        menu_5_title: "โกโก้เข้มข้นเย็น",
        menu_6_title: "ปังปิ้งพริกเผาหมูหยอง",
        menu_7_title: "เซ็ตอาหารเช้าไข่กระทะ",
        footer_title: "แวะมาเติมความหวานกันได้นะ",
        contact_address: "123 ถนนตัวอย่าง ตำบลในเมือง อำเภอเมือง อุบลราชธานี 34000",
        contact_phone: "0864563400",
        contact_hours: "เปิดบริการทุกวัน 10:00 - 20:00 น.",
        btn_delivery: "สั่งเดลิเวอรี่เลย (Grab/LINE MAN)",
        btn_map: "ดูแผนที่มาร้าน",
        btn_line: "แอดไลน์: 0864563400",
        btn_fb: "ติดตามผ่าน Facebook",
        footer_copy: "&copy; 2026 เปรมนมสด (Prem Nomsod). All Rights Reserved."
    },
    en: {
        nav_home: "Home",
        nav_about: "Atmosphere",
        nav_menu: "Signature Menu",
        nav_contact: "Contact Us",
        hero_title: "Prem Nomsod",
        hero_desc: "100% Fresh Milk Cafe & Delicate Desserts<br>Fulfill your happiness in every bite",
        hero_btn: "View Our Menu",
        about_title: "Our Atmosphere",
        about_desc: "A warm and minimalist relaxing corner for you to chill and enjoy delicious fresh milk and toast.",
        menu_title: "Signature Menu",
        menu_desc: "Selected premium ingredients for perfect tastes, including fresh milk, toast, and various desserts.",
        menu_1_title: "Butter & Condensed Milk Toast",
        menu_2_title: "Pandan Custard Toast",
        menu_3_title: "Iced Caramel Fresh Milk",
        menu_4_title: "Strawberry Jam Toast",
        menu_5_title: "Iced Rich Cocoa",
        menu_6_title: "Chili Paste & Pork Floss Toast",
        menu_7_title: "Pan-Fried Egg Breakfast Set",
        footer_title: "Come add some sweetness to your day",
        contact_address: "123 Sample Rd, Nai Mueang, Mueang, Ubon Ratchathani 34000",
        contact_phone: "0864563400",
        contact_hours: "Open daily 10:00 AM - 8:00 PM",
        btn_delivery: "Order Delivery",
        btn_map: "View Map",
        btn_line: "Add LINE: 0864563400",
        btn_fb: "Follow on Facebook",
        footer_copy: "&copy; 2026 Prem Nomsod. All Rights Reserved."
    },
    zh: {
        nav_home: "首页",
        nav_about: "店内环境",
        nav_menu: "推荐菜单",
        nav_contact: "联系我们",
        hero_title: "鲜奶之家",
        hero_desc: "100%纯鲜奶咖啡厅及精致甜点<br>每一口都充满幸福",
        hero_btn: "查看菜单",
        about_title: "店内环境",
        about_desc: "极简温馨的休息角落，让您在放松的同时享受美味的鲜奶和烤吐司。",
        menu_title: "推荐菜单",
        menu_desc: "精选优质食材，带来绝佳口感，包括鲜奶、烤吐司及多种甜点。",
        menu_1_title: "炼乳黄油吐司",
        menu_2_title: "斑斓咖椰吐司",
        menu_3_title: "冰焦糖鲜奶",
        menu_4_title: "草莓果酱吐司",
        menu_5_title: "浓郁冰可可",
        menu_6_title: "辣椒酱肉松吐司",
        menu_7_title: "煎蛋平底锅早餐套餐",
        footer_title: "来为你的生活加点甜吧",
        contact_address: "123 示例路, 奈孟, 孟区, 乌汶府 34000",
        contact_phone: "0864563400",
        contact_hours: "每天营业 10:00 - 20:00",
        btn_delivery: "外卖点餐 (Grab/LINE MAN)",
        btn_map: "查看地图",
        btn_line: "添加LINE: 0864563400",
        btn_fb: "关注Facebook",
        footer_copy: "&copy; 2026 Prem Nomsod. 保留所有权利。"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Language Switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');

    function setLanguage(lang) {
        // Update active class on buttons
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Translate elements
        elementsToTranslate.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Save preference
        localStorage.setItem('preferredLang', lang);
    }

    // Event listeners for language buttons
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Check saved language
    const savedLang = localStorage.getItem('preferredLang') || 'th';
    setLanguage(savedLang);

    // Mobile Navigation Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeBtn = document.querySelector('.close-btn');
    const mobileLinks = document.querySelectorAll('.mobile-nav a');

    function toggleMenu() {
        mobileNav.classList.toggle('active');
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '5px 0';
            navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        } else {
            navbar.style.padding = '0';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

    // Scroll Animation Observer (Fade-In)
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });
});
