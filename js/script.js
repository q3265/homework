/* ============================================
   全局音乐控制器
   ============================================ */

// 全局音乐控制器实例
let globalMusicController = null;

// 保存音乐状态到 localStorage
function saveMusicState(isPlaying, isMuted, currentTime) {
    localStorage.setItem('musicState', JSON.stringify({
        isPlaying,
        isMuted,
        currentTime
    }));
}

// 从 localStorage 加载音乐状态
function loadMusicState() {
    const state = localStorage.getItem('musicState');
    return state ? JSON.parse(state) : { isPlaying: false, isMuted: true, currentTime: 0 };
}

class MusicController {
    constructor() {
        // 获取 DOM 元素
        this.bgMusic = document.getElementById('bgMusic');
        this.musicToggle = document.getElementById('musicToggle');

        // 从存储加载状态
        const savedState = loadMusicState();

        // 初始化状态 - 新页面始终从非播放状态开始，由外部调用恢复
        this.isPlaying = false;
        this.isMuted = savedState.isMuted !== false;
        this.currentTime = savedState.currentTime || 0;
        this.wasPlayingBefore = savedState.isPlaying || false;

        // 绑定事件
        this.bindEvents();

        // 添加淡入效果
        this.addFadeEffect();
    }

    // 绑定事件监听器
    bindEvents() {
        // 音乐控制按钮点击事件
        if (this.musicToggle) {
            this.musicToggle.addEventListener('click', () => {
                this.toggleMusic();
            });
        }

        // 监听音乐结束事件
        this.bgMusic.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updateButtonState();
            saveMusicState(this.isPlaying, this.isMuted, this.currentTime);
        });

        // 监听音乐时间更新
        this.bgMusic.addEventListener('timeupdate', () => {
            if (this.isPlaying) {
                this.currentTime = this.bgMusic.currentTime;
                // 每5秒保存一次，避免频繁写入
                if (Math.floor(this.currentTime) % 5 === 0) {
                    saveMusicState(this.isPlaying, this.isMuted, this.currentTime);
                }
            }
        });

        // 监听音乐加载完成
        this.bgMusic.addEventListener('loadedmetadata', () => {
            if (this.currentTime > 0 && this.currentTime < this.bgMusic.duration) {
                this.bgMusic.currentTime = this.currentTime;
            }
        });

        // 页面可见性变化时处理音乐 - 仅控制播放/暂停，不改变播放状态
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });

        // 页面卸载时保存状态
        window.addEventListener('beforeunload', () => {
            saveMusicState(this.isPlaying, this.isMuted, this.bgMusic.currentTime);
        });

        // 页面隐藏时也保存状态（处理移动端）
        window.addEventListener('pagehide', () => {
            saveMusicState(this.isPlaying, this.isMuted, this.bgMusic.currentTime);
        });
    }

    // 切换音乐播放/暂停
    toggleMusic() {
        if (this.isPlaying) {
            this.pauseMusic();
        } else {
            this.playMusic();
        }
    }

    // 播放音乐
    playMusic() {
        // 恢复播放位置
        if (this.currentTime > 0) {
            this.bgMusic.currentTime = this.currentTime;
        }

        const playPromise = this.bgMusic.play();

        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    this.isPlaying = true;
                    this.isMuted = false;
                    this.updateButtonState();
                    console.log('背景音乐开始播放');
                    saveMusicState(this.isPlaying, this.isMuted, this.currentTime);
                })
                .catch(error => {
                    console.log('自动播放被阻止，需要用户交互:', error);
                    // 浏览器阻止自动播放，保持静音状态
                    this.isPlaying = false;
                    this.isMuted = true;
                    this.updateButtonState();
                    saveMusicState(this.isPlaying, this.isMuted, this.currentTime);
                });
        }
    }

    // 暂停音乐
    pauseMusic() {
        this.bgMusic.pause();
        this.isPlaying = false;
        this.isMuted = true;
        this.updateButtonState();
        console.log('背景音乐已暂停');
        saveMusicState(this.isPlaying, this.isMuted, this.currentTime);
    }

    // 更新按钮状态显示
    updateButtonState() {
        if (!this.musicToggle) return;
        if (this.isMuted || !this.isPlaying) {
            this.musicToggle.classList.add('muted');
            this.musicToggle.setAttribute('aria-label', '播放背景音乐');
        } else {
            this.musicToggle.classList.remove('muted');
            this.musicToggle.setAttribute('aria-label', '暂停背景音乐');
        }
    }

    // 页面可见性变化处理 - 只控制音频暂停/恢复，不改变播放状态
    handleVisibilityChange() {
        if (document.hidden && this.isPlaying) {
            // 页面隐藏时暂停音频，但保持 isPlaying 状态不变
            this.bgMusic.pause();
            this.currentTime = this.bgMusic.currentTime;
        } else if (!document.hidden && this.isPlaying) {
            // 页面可见时恢复播放
            this.bgMusic.play().catch(() => {});
        }
    }

    // 尝试恢复之前的播放状态（页间导航时调用）
    resumeIfNeeded() {
        if (this.wasPlayingBefore) {
            console.log('检测到之前正在播放，尝试恢复...');
            this.playMusic();
        }
    }

    // 添加淡入淡出效果
    addFadeEffect() {
        // 音乐淡入
        this.bgMusic.volume = 0;

        // 监听播放事件，实现淡入
        this.bgMusic.addEventListener('play', () => {
            this.fadeIn();
        });

        // 监听暂停事件，重置音量
        this.bgMusic.addEventListener('pause', () => {
            this.bgMusic.volume = 0;
        });
    }

    // 音量淡入效果
    fadeIn() {
        const targetVolume = 0.5;
        const duration = 2000;
        const steps = 20;
        const stepDuration = duration / steps;
        const volumeStep = targetVolume / steps;
        let currentStep = 0;

        const fadeInInterval = setInterval(() => {
            currentStep++;
            this.bgMusic.volume = Math.min(volumeStep * currentStep, targetVolume);

            if (currentStep >= steps) {
                clearInterval(fadeInInterval);
            }
        }, stepDuration);
    }

    // 设置音量
    setVolume(volume) {
        this.bgMusic.volume = Math.max(0, Math.min(1, volume));
    }
}

// 初始化全局音乐控制器
function initGlobalMusicController() {
    if (!globalMusicController) {
        globalMusicController = new MusicController();
    }
    return globalMusicController;
}

// 获取全局音乐控制器
function getGlobalMusicController() {
    return globalMusicController;
}

/* ============================================
   页面初始化
   ============================================ */

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 初始化音乐控制器
    const controller = initGlobalMusicController();

    // 尝试恢复之前的播放状态
    controller.resumeIfNeeded();

    // 添加页面加载完成后的动画效果
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    console.log('页面初始化完成');
    console.log('请记得在 index.html 中替换背景音乐文件路径');
    console.log('请记得在 styles.css 中替换背景图片路径');
});

/* ============================================
   使用说明
   ============================================ */

/*

音乐文件配置：
1. 在 index.html 中找到 <audio> 标签
2. 将 <source src="music.mp3" type="audio/mpeg"> 中的 "music.mp3" 替换为你的音乐文件路径
3. 支持的格式：MP3、OGG、WAV 等

背景图片配置：
1. 在 styles.css 中找到 .background-overlay 类
2. 将 url('background.jpg') 替换为你的背景图片路径

介绍按钮下拉菜单选项：
1. 在 index.html 中找到 id="introDropdown" 的下拉菜单
2. 将四个 <a> 标签中的文字替换为你自己的选项名称

*/
