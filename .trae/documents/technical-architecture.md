## 1. 架构设计

纯前端单页应用，所有数据本地 mock，无需后端服务。

```mermaid
graph TD
    A["React 应用层"] --> B["状态管理 (Zustand)"]
    A --> C["UI 组件层"]
    C --> C1["便当盒开启动画组件"]
    C --> C2["菜品卡片组件"]
    C --> C3["筛选栏组件"]
    C --> C4["侧边清单组件"]
    C --> C5["热量提示组件"]
    B --> D["本地 Mock 数据"]
    D --> D1["菜品数据 (含图片/价格/热量/分类)"]
    D --> D2["分类配置"]
    D --> D3["热量上限配置"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand
- **图标库**：Lucide React
- **后端**：无（纯前端 Mock 数据）
- **初始化工具**：vite-init（react-ts 模板）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页 - 便当盒点餐主界面 |

## 4. 数据模型

### 4.1 菜品数据结构

```typescript
interface Dish {
  id: string;
  name: string;
  price: number;
  calories: number;
  category: 'staple' | 'meat' | 'vegetable' | 'drink';
  image: string;
  description?: string;
}
```

### 4.2 购物车条目

```typescript
interface CartItem extends Dish {
  quantity: number;
}
```

### 4.3 分类配置

```typescript
interface Category {
  id: string;
  name: string;
  key: 'all' | 'staple' | 'meat' | 'vegetable' | 'drink';
}
```

### 4.4 应用状态

```typescript
interface AppState {
  dishes: Dish[];
  cart: CartItem[];
  selectedCategory: string;
  sortOrder: 'default' | 'price-asc' | 'price-desc';
  calorieLimit: number;
  isBentoOpen: boolean;
}
```

## 5. 目录结构

```
src/
├── components/
│   ├── BentoBox/          # 便当盒开启动画
│   ├── DishCard/          # 菜品卡片
│   ├── FilterBar/         # 筛选排序栏
│   ├── CartSidebar/       # 侧边购物清单
│   ├── CalorieAlert/      # 热量超标提示
│   └── CartItem/          # 购物车条目
├── data/
│   └── dishes.ts          # Mock 菜品数据
├── store/
│   └── useCartStore.ts    # Zustand 状态管理
├── types/
│   └── index.ts           # 类型定义
├── utils/
│   └── index.ts           # 工具函数
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 核心交互实现

- **便当盒动画**：使用 CSS 3D transform + keyframes 实现多层盒盖掀开效果
- **菜品筛选**：基于分类和排序的 computed 派生数据
- **购物车操作**：添加、移除、增减数量，通过 Zustand 统一管理
- **热量计算**：实时累加所有购物车菜品的热量 × 数量
- **超标检测**：热量超过预设上限时触发提示条动画
