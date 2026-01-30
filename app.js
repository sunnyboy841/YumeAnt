App({
  onLaunch: function () {
    // 小程序启动时执行的初始化操作
    console.log('App Launch');
  },
  onShow: function (options) {
    // 小程序显示时执行的操作
    console.log('App Show');
  },
  onHide: function () {
    // 小程序隐藏时执行的操作
    console.log('App Hide');
  },

  globalData: {
    userInfo: null
  }
})