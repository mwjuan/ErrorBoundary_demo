import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import "./locales/i18n";
import App from "./App";
import { ErrorBoundary } from "react-error-boundary";
import {
  StyleProvider,
  legacyLogicalPropertiesTransformer,
} from "@ant-design/cssinjs";

function fallbackRender({ error, resetErrorBoundary }) {
  return (
    <div role="alert" style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <h2 style={{ color: '#ff4d4f', marginBottom: '20px' }}>应用出现错误</h2>
      <p>错误信息: {error.message}</p>
      <div style={{ marginTop: '20px' }}>
        <button
          onClick={resetErrorBoundary}
          style={{
            padding: '8px 16px',
            backgroundColor: '#1890ff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          重试
        </button>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f0f0f0',
            color: '#333',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginLeft: '10px'
          }}
        >
          刷新页面
        </button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StyleProvider
    transformers={[legacyLogicalPropertiesTransformer]}
    hashPriority="high"
  >
    <ErrorBoundary
      fallbackRender={fallbackRender}
      onReset={(details) => {
        console.log("Error boundary reset with details:", details);
        // 可选：在这里可以添加重置应用状态的逻辑
      }}
      onError={(error, errorInfo) => {
        console.error("Error caught by ErrorBoundary:", error, errorInfo);
        // 可选：添加错误日志记录
      }}
    >
      <App />
    </ErrorBoundary>
  </StyleProvider>
);
