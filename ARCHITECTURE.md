# 功能架构

这个应用现在按产品工作流组织代码，不再把所有逻辑塞进一个大脚本。

## 应用层

- `src/app/state.js`: 共享内存状态，以及当前工作区/当前视频项目选择器。
- `src/app/storage.js`: localStorage 持久化和旧数据迁移。
- `src/app/router.js`: 页面分区导航和侧边栏角标。
- `src/main.js`: 应用启动和全局事件绑定。

## 共享层

- `src/shared/ids.js`: ID 生成。
- `src/shared/format.js`: 转义和格式化工具。
- `src/shared/modal.js`: 通用弹窗开关工具。

## 功能层

- `src/features/workspaces`: 创建、恢复、切换、删除工作区。
- `src/features/materials`: 上传商品素材，渲染素材库。
- `src/features/brief`: 生成、展示、编辑、重新生成商品 Brief。
- `src/features/shot-prompts`: 基于 Brief 生成视频 shot prompt。
- `src/features/storyboard`: 渲染基础分镜 storyboard 和分镜图。
- `src/features/shot-images`: 编辑图片提示词，重新生成分镜图。
- `src/features/shot-videos`: 生成、预览、重新生成分镜视频。
- `src/features/compose`: 将分镜视频一键合成为最终视频。
- `src/features/tasks`: 任务进度追踪。
- `src/features/preview`: 在线预览最终视频。
- `src/features/export`: 导出视频流程。

## 当前加载方式

项目目前还没有使用构建工具。`index.html` 按依赖顺序加载这些脚本，暂时保留 classic script 和现有全局函数，确保原有交互行为不变。

下一步清理可以把内联 `onclick` 改成各功能模块内部的事件委托。完成后，这些脚本就可以更顺滑地迁移到 ES Modules。
