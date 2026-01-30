Page({
  data: {
    // AI问答小组件显示状态
    showAIWidget: false,
  },
  // 显示AI问答小组件
  handleShowAIWidget() {
    this.setData({ showAIWidget: true });
  },
  // 关闭AI问答小组件
  handleCloseAIWidget() {
    this.setData({ showAIWidget: false });
  },
});