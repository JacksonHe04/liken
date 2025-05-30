'use client'
import { createContext, useContext, useState, ReactNode } from 'react';

// 定义模型类型
type ModelType = 'deepseek-v3-241226' | 'deepseek-r1-250120' | 'doubao-1.5-lite-32k-250115';

// 定义模型上下文类型
type ModelContextType = {
  currentModel: ModelType;
  setModel: (model: ModelType) => void;
};

// 创建模型上下文
const ModelContext = createContext<ModelContextType | undefined>(undefined);

// 创建模型提供者组件
export function ModelProvider({ children }: { children: ReactNode }) {
  const [currentModel, setCurrentModel] = useState<ModelType>('doubao-1.5-lite-32k-250115');

  // 切换模型
  const setModel = (model: ModelType) => {
    console.log('[ModelContext] 切换模型，当前模型:', model);
    setCurrentModel(model);
    document.cookie = `currentModel=${model}; path=/;`;
  };

  return (
    <ModelContext.Provider value={{ currentModel, setModel }}>
      {children}
    </ModelContext.Provider>
  );
}

// 使用模型上下文的自定义钩子
export function useModel() {
  const context = useContext(ModelContext);
  if (context === undefined) {
    throw new Error('useModel must be used within a ModelProvider');
  }
  return context;
}