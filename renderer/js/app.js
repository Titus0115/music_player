class AppController {
    constructor() {
        this.currentPage = '';
        this.isPlaying = false;
        this.isMaximized = false;
        this.init();
    }

    init() {
        this.detectCurrentPage();
        this.setupWindowControls();
        this.setupNavigation();
        this.setupPlayerControls();
        this.setupAnimations();
    }

    detectCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop().split('.')[0];
        this.currentPage = filename === 'index' ? 'home' : filename;
        this.updateNavigationState();
    }

    updateNavigationState() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            const page = item.dataset.page;
            if (page === this.currentPage) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    setupWindowControls() {
        const minimizeBtn = document.getElementById('minimize-btn');
        const maximizeBtn = document.getElementById('maximize-btn');
        const closeBtn = document.getElementById('close-btn');

        if (minimizeBtn) {
            minimizeBtn.addEventListener('click', () => {
                if (window.electronAPI) {
                    window.electronAPI.minimize();
                }
            });
        }

        if (maximizeBtn) {
            maximizeBtn.addEventListener('click', () => {
                if (window.electronAPI) {
                    window.electronAPI.maximize();
                }
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (window.electronAPI) {
                    window.electronAPI.close();
                }
            });
        }

        if (window.electronAPI) {
            window.electronAPI.isMaximized().then(isMaximized => {
                this.isMaximized = isMaximized;
                this.updateMaximizeButton();
            });

            window.electronAPI.onWindowMaximized((isMaximized) => {
                this.isMaximized = isMaximized;
                this.updateMaximizeButton();
            });
        }
    }

    updateMaximizeButton() {
        const maximizeBtn = document.getElementById('maximize-btn');
        const maximizeIcon = maximizeBtn?.querySelector('.material-symbols-outlined');
        if (maximizeIcon) {
            maximizeIcon.textContent = this.isMaximized ? 'check_box_outline_blank' : 'crop_square';
        }
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item[data-page]');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = item.dataset.page;
                if (targetPage && targetPage !== this.currentPage) {
                    this.navigateTo(targetPage);
                }
            });
        });
    }

    navigateTo(page) {
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.style.opacity = '0';
            mainContent.style.transform = 'translateY(10px)';
        }

        setTimeout(() => {
            window.location.href = `${page}.html`;
        }, 150);
    }

    setupPlayerControls() {
        const playPauseBtn = document.getElementById('play-pause-btn');
        
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', () => {
                this.togglePlay();
            });
        }

        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => {
                this.seekTo(e);
            });
        }
    }

    togglePlay() {
        this.isPlaying = !this.isPlaying;
        const playPauseBtn = document.getElementById('play-pause-btn');
        const icon = playPauseBtn?.querySelector('.material-symbols-outlined');
        
        if (icon) {
            icon.textContent = this.isPlaying ? 'pause' : 'play_arrow';
            if (this.isPlaying) {
                icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24";
            } else {
                icon.style.fontVariationSettings = "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24";
            }
        }
    }

    seekTo(event) {
        const progressBar = event.currentTarget;
        const rect = progressBar.getBoundingClientRect();
        const percent = (event.clientX - rect.left) / rect.width;
        const progressFill = progressBar.querySelector('.progress-fill');
        if (progressFill) {
            progressFill.style.width = `${percent * 100}%`;
        }
    }

    setupAnimations() {
        const mainContent = document.querySelector('.content-area');
        if (mainContent) {
            setTimeout(() => {
                mainContent.style.opacity = '1';
                mainContent.style.transform = 'translateY(0)';
            }, 50);
        }

        this.setupCardAnimations();
    }

    setupCardAnimations() {
        const cards = document.querySelectorAll('.group');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
                card.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new AppController();
});
