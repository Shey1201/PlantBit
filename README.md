# PlantBit 🌱

PlantBit 是一款极简主义的植物养成伴侣 App。它通过“数字孪生”的概念，将现实中的植物映射为像素风格的数字生命。秉持 "Less, but better" 的设计理念，PlantBit 旨在为植物爱好者提供一个低压力的、充满美感的记录空间。

## ✨ 主要功能 (Features)

### 1. 数字孪生主页 (Digital Twin Homepage)
- **像素植物**: 每一株植物都有对应的像素化身（Pixel Plant），拥有独特的呼吸和浮动动画。
- **状态机系统**: 基于最后一次互动时间，植物会呈现 "Happy" (开心), "Quiet" (安静), "Thirsty" (口渴) 等不同状态。
- **横向滑动交互**: 简洁的卡片式设计，左右滑动即可切换查看不同的植物。

### 2. 仪式感记录 (Ritual Recording)
- **极简拍摄**: 专为植物记录优化的相机界面。
- **辅助对齐**: 拍摄时提供参考线，确保植物生长记录的视觉一致性。
- **自动归档**: 拍摄的照片会自动生成带有时间戳的记录。

### 3. 杂志级日记 (Magazine Diary)
- **视觉化时间轴**: 使用 FlashList 构建的高性能列表，展示植物的生长历程。
- **杂志排版**: 自动化的图文排版，让每一次记录都像是在编辑一本精美的植物杂志。
- **沉浸式体验**: 全屏浏览模式，专注于回顾植物的点滴变化。

### 4. 隐私与离线优先 (Privacy & Offline First)
- **本地存储**: 所有数据（照片、状态）均存储在本地 (AsyncStorage + FileSystem)，无需联网即可使用。
- **数据掌控**: 用户完全拥有自己的数据，设置页面提供一键清除数据的合规选项。

## 🛠 技术栈 (Tech Stack)

- **核心框架**: [React Native](https://reactnative.dev/) (Expo SDK 52)
- **状态管理**: [Zustand](https://github.com/pmndrs/zustand) (配合 Persist 中间件实现持久化)
- **动画引擎**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **列表渲染**: [Shopify FlashList](https://shopify.github.io/flash-list/)
- **本地存储**: Async Storage & Expo FileSystem
- **导航**: React Navigation 7
- **语言**: TypeScript

## 🚀 快速开始 (Getting Started)

### 环境要求
- Node.js (推荐 LTS 版本)
- npm 或 yarn
- iOS 模拟器 (Mac) 或 Android 模拟器 / 真机

### 安装依赖

```bash
npm install
# 或者
yarn install
```

### 运行项目

**启动开发服务器:**

```bash
npx expo start
```

**在设备上预览:**
- **iOS**: 打开相机扫描终端中的二维码 (需要安装 Expo Go)。
- **Android**: 在 Expo Go App 中扫描二维码。
- **Web**: 按 `w` 键在浏览器中预览。

## 📂 目录结构

```
src/
├── assets/          # 图标与静态资源
├── components/      # 可复用组件 (PixelPlant, MagazineCard 等)
├── context/         # 全局状态管理 (PlantStore)
├── hooks/           # 自定义 Hooks (useDigitalTwin 等)
├── navigation/      # 导航配置
├── screens/         # 页面 (Home, Camera, Diary, AddPlant, Settings)
├── utils/           # 工具函数
└── types.ts         # TypeScript 类型定义
```

## 📄 许可证

MIT License
