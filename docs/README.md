# 暖白色简约高级首页

一个具有液态玻璃质感按钮的简约高级首页，包含背景音乐控制功能。

## 功能特性

✨ **液态玻璃按钮** - 采用 Apple 风格的液态玻璃效果，高级感十足
🎵 **背景音乐控制** - 右上角音符图标，点击切换背景音乐
🖱️ **下拉菜单** - 介绍按钮悬停展开四个选项
📱 **响应式设计** - 完美适配桌面和移动设备
♿ **无障碍支持** - 支持减少动画偏好和高对比度模式

## 快速开始

### 1. 配置背景音乐

在 `index.html` 文件中找到 `<audio>` 标签：

```html
<audio id="bgMusic" loop>
    <!-- 替换为你的音乐文件路径 -->
    <source src="music.mp3" type="audio/mpeg">
    <source src="music.ogg" type="audio/ogg">
</audio>
```

**步骤：**
1. 将你的音乐文件（如 `my-music.mp3`）放入项目目录
2. 将 `src="music.mp3"` 改为 `src="my-music.mp3"`

**支持的音乐格式：**
- MP3（推荐）
- OGG
- WAV
- AAC

### 2. 配置背景图片

在 `styles.css` 文件中找到 `.background-overlay` 类：

```css
.background-overlay {
    background-image:
        linear-gradient(135deg, rgba(250, 248, 245, 0.85), rgba(245, 243, 240, 0.75)),
        url('background.jpg'); /* 替换为你的背景图片 */
}
```

**步骤：**
1. 将你的背景图片（如 `bg.jpg`）放入项目目录
2. 将 `url('background.jpg')` 改为 `url('bg.jpg')`

**推荐图片规格：**
- 分辨率：1920x1080 或更高
- 格式：JPG、PNG、WebP
- 大小：建议 < 2MB 以保证加载速度

### 3. 自定义介绍按钮下拉菜单

在 `index.html` 文件中找到 `id="introDropdown"` 的下拉菜单：

```html
<div class="dropdown-menu" id="introDropdown">
    <!-- 用户自定义选项1 - 请替换为实际的选项名称 -->
    <a href="#" class="dropdown-item">选项一</a>
    <!-- 用户自定义选项2 - 请替换为实际的选项名称 -->
    <a href="#" class="dropdown-item">选项二</a>
    <!-- 用户自定义选项3 - 请替换为实际的选项名称 -->
    <a href="#" class="dropdown-item">选项三</a>
    <!-- 用户自定义选项4 - 请替换为实际的选项名称 -->
    <a href="#" class="dropdown-item">选项四</a>
</div>
```

**修改步骤：**
1. 将 `选项一` 改为你想要的名称（如 `关于我们`）
2. 将 `href="#"` 改为实际链接（如 `href="about.html"`）
3. 对其他三个选项重复上述操作

### 4. 配置论坛和工具箱链接

在 `index.html` 中找到论坛和工具箱按钮：

```html
<!-- 论坛按钮 -->
<button class="entry-button liquid-glass" onclick="location.href='#forum'">

<!-- 工具箱按钮 -->
<button class="entry-button liquid-glass" onclick="location.href='#toolbox'">
```

将 `#forum` 和 `#toolbox` 替换为实际的页面链接。

## 项目结构

```
blog-website/
├── index.html      # 首页 HTML
├── styles.css      # 样式文件
├── script.js       # JavaScript 功能
├── README.md       # 使用说明
├── music.mp3       # 背景音乐（需要你添加）
└── background.jpg  # 背景图片（需要你添加）
```

## 设计特点

### 🎨 暖白色配色方案
- 主背景：`#FAF8F5`（暖白）
- 文字：`#2C2825`（暖黑）
- 高级感的低对比度配色

### 💎 液态玻璃按钮
- 24px 背景模糊
- 多层渐变叠加
- 悬停放大效果
- 物理按压反馈

### 🎵 音乐控制功能
- 默认静音（避免浏览器自动播放限制）
- 点击切换播放/暂停
- 音量淡入效果
- 页面可见性智能控制

### 📱 响应式布局
- 桌面端居中显示
- 移动端自适应
- 触摸友好的按钮尺寸

## 浏览器兼容性

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 不支持

## 使用提示

1. **首次访问**：由于浏览器安全策略，音乐不会自动播放，需要点击右上角音符图标手动开启
2. **音量控制**：音乐音量默认设置为 50%，可在 `script.js` 中的 `targetVolume` 参数调整
3. **淡入时长**：音乐淡入效果默认 2 秒，可在 `script.js` 中的 `duration` 参数调整
4. **背景透明度**：背景图片上的白色遮罩透明度可在 `styles.css` 中调整

## 自定义配色

如需修改配色方案，在 `styles.css` 的 `:root` 部分修改：

```css
:root {
    --color-bg-primary: #FAF8F5;      /* 主背景色 */
    --color-text-primary: #2C2825;    /* 主文字色 */
    --glass-bg: rgba(255, 255, 255, 0.15);  /* 玻璃背景色 */
}
```

## 故障排除

**音乐无法播放？**
- 检查音乐文件路径是否正确
- 检查音乐文件格式是否支持
- 尝试在浏览器控制台查看错误信息

**背景图片不显示？**
- 检查图片文件路径是否正确
- 检查图片文件名大小写是否匹配
- 确保图片文件存在

**下拉菜单不显示？**
- 确保鼠标悬停在介绍按钮上
- 检查浏览器是否支持 backdrop-filter

## 下一步

1. 添加实际的背景图片和音乐文件
2. 自定义下拉菜单选项和链接
3. 创建论坛和工具箱页面
4. 根据需要调整配色和样式

## 许可证

MIT License - 可自由使用和修改
