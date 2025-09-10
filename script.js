// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const projectGrid = document.querySelector('.project-grid');
    const certificateGrid = document.querySelector('.certificate-grid');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.getElementsByClassName('close')[0];
    const nav = document.querySelector('nav');

    // 项目数据 - 您可以在这里替换为自己的项目信息
    const projects = [
        { id: 1, title: "节能赛车项目", thumbnail: "tupian/xiangmu/001.jpg", fullsize: "tupian/xiangmu/001.jpg" },
        { id: 2, title: "节能赛车实物", thumbnail: "tupian/xiangmu/002.jpg", fullsize: "tupian/xiangmu/002.jpg" },
        { id: 3, title: "智能垃圾桶模型", thumbnail: "tupian/xiangmu/003.jpg", fullsize: "tupian/xiangmu/003.jpg" },
        { id: 4, title: "智能垃圾桶实物", thumbnail: "tupian/xiangmu/004.jpg", fullsize: "tupian/xiangmu/004.jpg" },
        { id: 5, title: "自动农机模型", thumbnail: "tupian/xiangmu/005.jpg", fullsize: "tupian/xiangmu/005.jpg" },
        { id: 6, title: "自动农机实物", thumbnail: "tupian/xiangmu/006.jpg", fullsize: "tupian/xiangmu/006.jpg" },
        { id: 7, title: "救援小车实物", thumbnail: "tupian/xiangmu/007.jpg", fullsize: "tupian/xiangmu/007.jpg" },
        { id: 8, title: "救援小车模型与实物", thumbnail: "tupian/xiangmu/008.jpg", fullsize: "tupian/xiangmu/008.jpg" },
        { id: 9, title: "小车的视觉功能", thumbnail: "tupian/xiangmu/009.jpg", fullsize: "tupian/xiangmu/009.jpg" },
        { id: 10, title: "电机控制器实物", thumbnail: "tupian/xiangmu/010.jpg", fullsize: "tupian/xiangmu/010.jpg" },
        { id: 11, title: "电机控制器PCB", thumbnail: "tupian/xiangmu/011.jpg", fullsize: "tupian/xiangmu/011.jpg" }
    ];

    // 生成项目图片
    projects.forEach(project => {
        const projectItem = document.createElement('div');
        projectItem.className = 'project-item';
        projectItem.innerHTML = `
            <div class="project-img-container">
                <img src="${project.thumbnail}" alt="${project.title}" class="project-img">
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
            </div>
        `;
        projectGrid.appendChild(projectItem);

        // 添加点击事件以打开模态框
        projectItem.addEventListener('click', function() {
            openModal(project.fullsize, project.title);
        });
    });

    // 荣誉证书数据 - 您可以在这里替换为自己的证书信息
    const certificates = [
        { id: 1, title: "壳牌马拉松黑马奖", thumbnail: "tupian/rongyu/001.jpg", fullsize: "tupian/rongyu/001.jpg" },
        { id: 2, title: "赛场开幕", thumbnail: "tupian/rongyu/002.jpg", fullsize: "tupian/rongyu/002.jpg" },
        { id: 3, title: "Honda第4名", thumbnail: "tupian/rongyu/003.jpg", fullsize: "tupian/rongyu/003.jpg" },
        { id: 4, title: "智能垃圾桶国赛合影", thumbnail: "tupian/rongyu/004.jpg", fullsize: "tupian/rongyu/004.jpg" },
        { id: 5, title: "智能垃圾桶国赛铜奖", thumbnail: "tupian/rongyu/005.jpg", fullsize: "tupian/rongyu/005.jpg" },
        { id: 6, title: "自动农机国赛铜奖", thumbnail: "tupian/rongyu/006.jpg", fullsize: "tupian/rongyu/006.jpg" },
        { id: 7, title: "节能减排天津市三等奖", thumbnail: "tupian/rongyu/007.jpg", fullsize: "tupian/rongyu/007.jpg" },
        { id: 8, title: "节能减排天津市特等奖", thumbnail: "tupian/rongyu/008.jpg", fullsize: "tupian/rongyu/008.jpg" },
        { id: 9, title: "节能减排国赛铜奖", thumbnail: "tupian/rongyu/009.jpg", fullsize: "tupian/rongyu/009.jpg" }
    ];

    // 生成荣誉证书
    certificates.forEach(certificate => {
        const certificateItem = document.createElement('div');
        certificateItem.className = 'certificate-item';
        certificateItem.innerHTML = `
            <div class="certificate-img-container">
                <img src="${certificate.thumbnail}" alt="${certificate.title}" class="certificate-img">
            </div>
            <div class="certificate-info">
                <h3 class="certificate-title">${certificate.title}</h3>
            </div>
        `;
        certificateGrid.appendChild(certificateItem);

        // 添加点击事件以打开模态框
        certificateItem.addEventListener('click', function() {
            openModal(certificate.fullsize, certificate.title);
        });
    })

    // 打开模态框函数
    function openModal(imgSrc, captionText) {
        modal.style.display = 'flex';
        modalImage.src = imgSrc;
        modalCaption.innerHTML = captionText;
        document.body.style.overflow = 'hidden'; // 防止背景滚动
    }

    // 关闭模态框
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // 恢复背景滚动
    });

    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // 响应式菜单切换
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // 点击导航链接后关闭菜单
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });

    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 图片加载动画
    const images = document.querySelectorAll('.project-img, .certificate-img');
    images.forEach(img => {
        img.onload = function() {
            this.style.animationDelay = Math.random() * 0.3 + 's';
        };
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });

    // 为元素添加进入视口时的动画效果
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.section-title, .project-item, .certificate-item, .about-text');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // 初始设置元素的动画状态
    document.querySelectorAll('.section-title, .project-item, .certificate-item, .about-text').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // 监听滚动事件以触发动画
    window.addEventListener('scroll', animateOnScroll);
    
    // 初始触发一次动画检查
    animateOnScroll();
});