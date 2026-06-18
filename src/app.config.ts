export default defineAppConfig({
  pages: [
    'pages/monitor/index',
    'pages/report/index',
    'pages/mine/index',
    'pages/alert-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#1e40af',
    navigationBarTitleText: '舆情值班通',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#94a3b8',
    selectedColor: '#1e40af',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/monitor/index',
        text: '今日监测'
      },
      {
        pagePath: 'pages/report/index',
        text: '上报快报'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的中心'
      }
    ]
  }
})
