import type { Alert, Report, FilterConfig, UserInfo, DutyRecord, HourlyTrend } from '@/types';

export const filterConfig: FilterConfig = {
  districts: [
    { label: '全部辖区', value: 'all' },
    { label: '江城区', value: 'jiangcheng' },
    { label: '海湾区', value: 'haiwan' },
    { label: '新城区', value: 'xincheng' },
    { label: '旧城区', value: 'jiucheng' },
    { label: '高新区', value: 'gaoxin' },
    { label: '开发区', value: 'kaifa' }
  ],
  departments: [
    { label: '全部部门', value: 'all' },
    { label: '水务局', value: 'shuiju' },
    { label: '供电局', value: 'gongdian' },
    { label: '交通局', value: 'jiaotong' },
    { label: '教育局', value: 'jiaoyu' },
    { label: '卫健委', value: 'weijianwei' },
    { label: '住建局', value: 'zhujian' },
    { label: '人社局', value: 'renshe' },
    { label: '生态环境局', value: 'huanjing' },
    { label: '政务服务中心', value: 'zhengwu' }
  ],
  topics: [
    { label: '全部主题', value: 'all' },
    { label: '停水停电', value: 'water_electricity' },
    { label: '交通拥堵', value: 'traffic' },
    { label: '校园安全', value: 'campus_safety' },
    { label: '窗口服务投诉', value: 'service_complaint' },
    { label: '环境污染', value: 'environment' },
    { label: '医疗卫生', value: 'health' },
    { label: '物业管理', value: 'housing' },
    { label: '劳资纠纷', value: 'labor' }
  ]
};

const generateTrend = (base: number, growth: number): HourlyTrend[] => {
  const hours = ['06', '07', '08', '09', '10', '11', '12', '13', '14'];
  return hours.map((h, i) => ({
    hour: h + ':00',
    count: Math.floor(base * (0.3 + i * 0.12 + growth * 0.05)),
    heat: Math.floor(base * 2 * (0.2 + i * 0.15 + growth * 0.08))
  }));
};

export const alerts: Alert[] = [
  {
    id: 'alert001',
    title: '江城区大面积停水超过6小时 居民反映生活受严重影响',
    level: 'urgent',
    topic: 'water_electricity',
    topicLabel: '停水停电',
    district: '江城区',
    department: '水务局',
    firstTime: '2026-06-19 08:30:00',
    duration: '6小时23分',
    mainDemand: '江城区多个社区从今早8时起突然停水，无提前通知。居民反映饮用水、做饭、洗漱困难，部分高层小区二次供水也已停止。有居民称家中老人孩子无法正常生活，餐饮店被迫停业。',
    location: '江城区',
    locationDetail: '解放路、人民路、中山路沿线约12个社区',
    heat: 28560,
    heatGrowth: 312,
    totalCount: 1286,
    forwardCount: 342,
    commentCount: 658,
    sources: ['bbs', 'video', 'politics', 'news'],
    trend: generateTrend(120, 3),
    comments: [
      { id: 'c1', user: '阳光花园业主', content: '突然停水快一天了！家里老人行动不便，水都没得喝，物业也不知道什么时候来水', time: '2026-06-19 14:20:00', source: 'bbs', likes: 156 },
      { id: 'c2', user: '城南老张', content: '我开餐馆的，今天中午全是客，厨房突然停水，几十桌客人都退了，损失谁赔？', time: '2026-06-19 12:45:00', source: 'video', likes: 289 },
      { id: 'c3', user: '问政用户8821', content: '请问水务局，停水前为什么不在小区公告？也没有短信通知？严重影响工作生活', time: '2026-06-19 11:30:00', source: 'politics', likes: 324 },
      { id: 'c4', user: '城市观察员', content: '这次停水涉及范围非常广，解放路沿线十几个小区，几万人受影响，希望尽快恢复', time: '2026-06-19 13:10:00', source: 'news', likes: 87 }
    ],
    forwards: [
      { id: 'f1', platform: '本地论坛', user: '江城百事通', time: '2026-06-19 09:15:00', content: '突发！江城区大面积停水，涉及解放路多个社区...', count: 168 },
      { id: 'f2', platform: '短视频', user: '本地生活博主', time: '2026-06-19 10:30:00', content: '实拍江城停水现场，居民排队取水...', count: 98 },
      { id: 'f3', platform: '本地论坛', user: '业主之家', time: '2026-06-19 11:45:00', content: '阳光花园、紫荆花园等多个小区停水超3小时...', count: 76 }
    ],
    isPushed: true,
    pushTime: '2026-06-19 10:00:00'
  },
  {
    id: 'alert002',
    title: '早高峰主干道严重拥堵 通勤耗时超正常3倍',
    level: 'important',
    topic: 'traffic',
    topicLabel: '交通拥堵',
    district: '新城区',
    department: '交通局',
    firstTime: '2026-06-19 07:20:00',
    duration: '2小时50分',
    mainDemand: '新城区主干道今早7点起发生严重拥堵，从城东到城西全线瘫痪。疑似因昨晚暴雨导致路面塌陷，施工围挡占据半幅路面，未有交警疏导。大量市民迟到，部分人选择弃车步行。',
    location: '新城区',
    locationDetail: '人民大道（东环路至西环路全段）',
    heat: 15680,
    heatGrowth: 186,
    totalCount: 742,
    forwardCount: 186,
    commentCount: 412,
    sources: ['video', 'bbs', 'news'],
    trend: generateTrend(80, 2),
    comments: [
      { id: 'c5', user: '通勤族小李', content: '平时20分钟的路程今天开了1个半小时！迟到被扣全勤奖，施工方提前没有任何通知', time: '2026-06-19 09:30:00', source: 'video', likes: 234 },
      { id: 'c6', user: '早高峰出行', content: '东环路口已经堵死了，看到几辆救护车也被堵在里面出不来，很危险！', time: '2026-06-19 08:45:00', source: 'bbs', likes: 178 },
      { id: 'c7', user: '本地新闻评论', content: '建议交通局建立突发路况预警机制，这种情况完全可以提前通知市民绕行', time: '2026-06-19 10:00:00', source: 'news', likes: 65 }
    ],
    forwards: [
      { id: 'f4', platform: '短视频', user: '路况播报员', time: '2026-06-19 07:45:00', content: '人民大道全线拥堵，建议绕行...', count: 112 },
      { id: 'f5', platform: '本地论坛', user: '车主之家', time: '2026-06-19 08:20:00', content: '实时路况：东环路至西环路方向严重拥堵...', count: 74 }
    ],
    isPushed: true,
    pushTime: '2026-06-19 08:30:00'
  },
  {
    id: 'alert003',
    title: '某小学门口出现可疑人员 家长反映校方安保松懈',
    level: 'urgent',
    topic: 'campus_safety',
    topicLabel: '校园安全',
    district: '海湾区',
    department: '教育局',
    firstTime: '2026-06-19 11:20:00',
    duration: '3小时10分',
    mainDemand: '海湾区第一小学放学时段，有家长发现校门口附近徘徊着两名可疑人员，长时间观察学生。家长反映保安未上前询问，学校门口无民警值守。已有多位家长在校方微信群反映此情况，要求加强安保。',
    location: '海湾区',
    locationDetail: '第一小学正门（海滨路128号）',
    heat: 32450,
    heatGrowth: 425,
    totalCount: 1528,
    forwardCount: 468,
    commentCount: 892,
    sources: ['bbs', 'politics', 'video'],
    trend: generateTrend(150, 4),
    comments: [
      { id: 'c8', user: '一年级家长', content: '今天接孩子看到两个陌生人在门口晃来晃去，盯着孩子看，保安就在旁边聊天，完全不管', time: '2026-06-19 12:30:00', source: 'bbs', likes: 456 },
      { id: 'c9', user: '学生妈妈', content: '学校门口就应该配个警察，我们家孩子胆子小，每次路过都害怕', time: '2026-06-19 13:15:00', source: 'video', likes: 378 },
      { id: 'c10', user: '问政用户2036', content: '教育局应该对全区学校开展一次校园安全检查，特别是上下学时段的安保力量，这是底线问题', time: '2026-06-19 14:00:00', source: 'politics', likes: 512 }
    ],
    forwards: [
      { id: 'f6', platform: '本地论坛', user: '家长互助群', time: '2026-06-19 11:50:00', content: '紧急提醒：一小门口有可疑人员，接孩子的家长注意！', count: 256 },
      { id: 'f7', platform: '短视频', user: '本地正能量', time: '2026-06-19 13:00:00', content: '希望每所学校门口都能有民警值守', count: 212 }
    ],
    isPushed: true,
    pushTime: '2026-06-19 12:30:00'
  },
  {
    id: 'alert004',
    title: '政务大厅窗口工作人员态度恶劣 市民排队3小时被拒办',
    level: 'important',
    topic: 'service_complaint',
    topicLabel: '窗口服务投诉',
    district: '旧城区',
    department: '政务服务中心',
    firstTime: '2026-06-19 09:10:00',
    duration: '5小时20分',
    mainDemand: '多位市民反映旧城区政务服务中心不动产登记窗口工作人员态度恶劣，办事拖延。一位老大爷排队3小时后被以材料不齐全为由拒办，且不一次性告知所缺材料，老人情绪激动当场晕倒。另有市民反映窗口人员上班时间玩手机。',
    location: '旧城区',
    locationDetail: '政务服务中心二楼不动产登记窗口',
    heat: 18920,
    heatGrowth: 245,
    totalCount: 896,
    forwardCount: 268,
    commentCount: 542,
    sources: ['video', 'bbs', 'politics', 'news'],
    trend: generateTrend(90, 3),
    comments: [
      { id: 'c11', user: '办事群众', content: '亲眼看到那个老大爷被气得坐在地上哭，工作人员还在笑，实在太过分了！', time: '2026-06-19 12:15:00', source: 'video', likes: 567 },
      { id: 'c12', user: '正义市民', content: '窗口单位是政府的脸面，这种服务态度必须严肃处理，不能让一粒老鼠屎坏了一锅汤', time: '2026-06-19 13:00:00', source: 'bbs', likes: 423 },
      { id: 'c13', user: '问政用户4421', content: '建议政务服务中心安装满意度评价器，对群众投诉及时调查处理', time: '2026-06-19 14:20:00', source: 'politics', likes: 312 }
    ],
    forwards: [
      { id: 'f8', platform: '短视频', user: '正义拍客', time: '2026-06-19 11:30:00', content: '实拍政务中心窗口态度问题', count: 186 },
      { id: 'f9', platform: '本地论坛', user: '民生观察', time: '2026-06-19 12:45:00', content: '旧城区政务中心又被投诉了', count: 82 }
    ],
    isPushed: true,
    pushTime: '2026-06-19 11:30:00'
  },
  {
    id: 'alert005',
    title: '工业园区企业夜间偷排废气 居民夜不能寐',
    level: 'important',
    topic: 'environment',
    topicLabel: '环境污染',
    district: '高新区',
    department: '生态环境局',
    firstTime: '2026-06-18 22:40:00',
    duration: '15小时50分',
    mainDemand: '高新区多个小区居民反映，从昨晚10点起闻到强烈刺激性气味，疑似园区企业夜间偷排废气。多位居民出现咳嗽、头晕症状，家里不敢开窗。居民称此情况已持续一周左右，多次向环保部门投诉未得到解决。',
    location: '高新区',
    locationDetail: '工业园区周边幸福小区、蓝天花园等',
    heat: 12560,
    heatGrowth: 156,
    totalCount: 586,
    forwardCount: 142,
    commentCount: 312,
    sources: ['bbs', 'politics'],
    trend: generateTrend(60, 2),
    comments: [
      { id: 'c14', user: '幸福小区居民', content: '半夜被刺鼻气味熏醒，家里小孩一直在咳嗽，开窗通风味更大，真的很担心健康问题', time: '2026-06-19 07:30:00', source: 'bbs', likes: 289 },
      { id: 'c15', user: '问政用户7712', content: '投诉多次都没有下文，是不是企业有保护伞？请生态环境局给出明确答复', time: '2026-06-19 09:00:00', source: 'politics', likes: 356 }
    ],
    forwards: [
      { id: 'f10', platform: '本地论坛', user: '环保志愿者', time: '2026-06-19 06:30:00', content: '高新区又现偷排，环保部门在哪里？', count: 142 }
    ],
    isPushed: false
  },
  {
    id: 'alert006',
    title: '某小区物业长期不作为 业主集体维权',
    level: 'normal',
    topic: 'housing',
    topicLabel: '物业管理',
    district: '开发区',
    department: '住建局',
    firstTime: '2026-06-19 10:00:00',
    duration: '4小时30分',
    mainDemand: '开发区某大型小区业主集体反映物业公司长期不作为：电梯故障半月未修、消防通道被堵、地下车库漏水、保洁不到位。业主多次投诉住建局后，问题仍未解决。已有业主计划成立业主委员会更换物业。',
    location: '开发区',
    locationDetail: '盛世华庭小区',
    heat: 6820,
    heatGrowth: 78,
    totalCount: 326,
    forwardCount: 68,
    commentCount: 186,
    sources: ['bbs', 'politics'],
    trend: generateTrend(40, 1),
    comments: [
      { id: 'c16', user: '盛世华庭业主', content: '物业费年年涨，服务质量年年降，电梯坏了半个月没人修，每天爬20楼！', time: '2026-06-19 12:00:00', source: 'bbs', likes: 178 }
    ],
    forwards: [],
    isPushed: false
  },
  {
    id: 'alert007',
    title: '某医院门诊排队时间过长 患者怨声载道',
    level: 'normal',
    topic: 'health',
    topicLabel: '医疗卫生',
    district: '新城区',
    department: '卫健委',
    firstTime: '2026-06-19 08:00:00',
    duration: '6小时30分',
    mainDemand: '新城区人民医院门诊挂号、缴费排队超2小时，预约形同虚设。老年患者不会用智能手机挂号，排队几近虚脱。患者反映虽然开通了网上预约，但专家号都被黄牛垄断，现场号太少。',
    location: '新城区',
    locationDetail: '人民医院门诊大厅',
    heat: 5680,
    heatGrowth: 62,
    totalCount: 268,
    forwardCount: 42,
    commentCount: 148,
    sources: ['bbs', 'video', 'news'],
    trend: generateTrend(35, 1),
    comments: [
      { id: 'c17', user: '就医患者', content: '早上6点就来排队，9点半才看上病，实际看病就5分钟，全耗在排队上了', time: '2026-06-19 10:00:00', source: 'bbs', likes: 128 }
    ],
    forwards: [],
    isPushed: false
  },
  {
    id: 'alert008',
    title: '某企业拖欠员工工资 员工集体讨薪',
    level: 'important',
    topic: 'labor',
    topicLabel: '劳资纠纷',
    district: '开发区',
    department: '人社局',
    firstTime: '2026-06-19 09:30:00',
    duration: '5小时00分',
    mainDemand: '开发区某电子科技公司50余名员工聚集在公司门口讨薪，据称公司已拖欠3个月工资。员工代表与人社局沟通无果，有员工出现情绪激动情况。现场已有民警维持秩序，围观群众较多。',
    location: '开发区',
    locationDetail: '科技创新园内某电子科技公司门口',
    heat: 14280,
    heatGrowth: 198,
    totalCount: 672,
    forwardCount: 156,
    commentCount: 386,
    sources: ['video', 'bbs', 'news'],
    trend: generateTrend(70, 3),
    comments: [
      { id: 'c18', user: '讨薪员工', content: '辛辛苦苦三个月，一分钱工资没拿到，家里老人孩子还等着钱用！', time: '2026-06-19 11:00:00', source: 'video', likes: 356 },
      { id: 'c19', user: '现场目击者', content: '路过看到很多人在门口拉横幅，希望人社局尽快介入，不要让事情闹大', time: '2026-06-19 12:30:00', source: 'bbs', likes: 168 }
    ],
    forwards: [
      { id: 'f11', platform: '短视频', user: '社会观察员', time: '2026-06-19 10:30:00', content: '开发区某企业门前讨薪现场', count: 156 }
    ],
    isPushed: true,
    pushTime: '2026-06-19 11:00:00'
  }
];

export const reports: Report[] = [
  {
    id: 'rpt001',
    alertId: 'alert001',
    title: '关于江城区大面积停水情况的快报',
    level: 'urgent',
    createTime: '2026-06-19 11:00:00',
    updateTime: '2026-06-19 14:30:00',
    sceneVerify: '经现场核实，江城区解放路、人民路、中山路沿线确实存在大面积停水情况，涉及约12个社区、居民约3.5万人。经与水务集团联系，原因是解放路主供水管道发生爆裂，抢修队伍已于9时30分到达现场作业。',
    responsibleUnit: '市水务局、江城水务集团',
    contactPerson: '张局长',
    contactPhone: '138xxxx1234',
    suggestedResponse: '预计今日18时前恢复供水。建议立即通过短信、小区公告等方式通知受影响居民；协调应急送水车到各小区临时供水；请受影响餐饮店铺视情况暂停营业；水务集团抢修完毕后出具事故调查报告。',
    additionalNotes: '已通知应急办协调送水车。部分居民情绪稳定，暂无非正常聚集情况。',
    status: 'forwarded',
    forwardTargets: ['王副市长', '应急管理局', '水务局', '江城区政府办公室']
  },
  {
    id: 'rpt002',
    alertId: 'alert003',
    title: '关于海湾区第一小学门口可疑人员情况的快报',
    level: 'urgent',
    createTime: '2026-06-19 13:00:00',
    updateTime: '2026-06-19 14:00:00',
    sceneVerify: '经与辖区派出所核实，下午13时已派民警到一小门口巡查，未发现可疑人员。经调取监控，发现两名男子为附近装修工人，在门口等候接孩子的亲属。但校方安保力量确实存在不足，保安年龄偏大，应急处置能力有待提升。',
    responsibleUnit: '市教育局、海湾区分局',
    contactPerson: '李主任',
    contactPhone: '139xxxx5678',
    suggestedResponse: '教育局立即对全区学校开展校园安全专项检查；上下学时段在每所学校门口安排1名民警或辅警值守；对学校保安队伍进行年龄结构优化和应急培训；加强校园安全宣传，公布家长举报热线。',
    additionalNotes: '派出所已加强一小周边巡逻频次。校方已在家长群发布情况说明，家长情绪稳定。',
    status: 'submitted',
    forwardTargets: ['李副市长', '教育局', '公安局', '海湾区政府']
  },
  {
    id: 'rpt003',
    alertId: 'alert002',
    title: '关于新城区主干道严重拥堵情况的快报',
    level: 'important',
    createTime: '2026-06-19 09:30:00',
    updateTime: '2026-06-19 10:30:00',
    sceneVerify: '经现场核实，人民大道塌陷位置位于东环路交叉口西200米处，施工方昨夜进行抢修但未完成，围挡占道未及时通知交警部门。10时交警到场疏导后，交通已逐步恢复。',
    responsibleUnit: '市交通局、住建局、交警支队',
    contactPerson: '王队长',
    contactPhone: '137xxxx9012',
    suggestedResponse: '建立道路施工前报备机制，施工方必须提前24小时向交警部门报备占道情况；重要道路施工期间交警必须到场疏导；开发路况预警App，实时向市民推送路况信息；对本次未报备的施工方依规处罚。',
    additionalNotes: '交通已于10时30分恢复正常。',
    status: 'forwarded',
    forwardTargets: ['交通局', '住建局', '交警支队', '新城区政府办公室']
  },
  {
    id: 'rpt004',
    alertId: 'alert008',
    title: '关于开发区某企业拖欠工资集体讨薪情况的快报',
    level: 'important',
    createTime: '2026-06-19 11:30:00',
    updateTime: '2026-06-19 13:30:00',
    sceneVerify: '经核实，该电子科技公司确有拖欠50余名员工3个月工资合计约85万元情况。公司法人称近期资金链紧张正在融资。人社局劳动监察大队已介入调查，现场员工情绪已平复。',
    responsibleUnit: '市人社局、开发区管委会',
    contactPerson: '陈局长',
    contactPhone: '136xxxx3456',
    suggestedResponse: '人社局劳动监察大队依法立案查处；责令公司3日内出具工资支付计划；协调法律援助中心为员工提供免费法律咨询；开发区管委会协助公司寻找融资渠道；如公司逾期不支付工资，依法申请法院强制执行。',
    additionalNotes: '已协调开发区管委会垫付部分员工基本生活费。现场秩序稳定。',
    status: 'draft',
    forwardTargets: []
  }
];

export const currentUser: UserInfo = {
  name: '王明华',
  title: '舆情监测专员',
  department: '市委宣传部网络舆情处',
  phone: '138-xxxx-8888',
  avatar: 'https://picsum.photos/id/1005/200/200',
  dutyToday: {
    id: 'duty001',
    date: '2026-06-19',
    shift: '白班 (08:00 - 20:00)',
    alertCount: 8,
    reportCount: 4,
    processedCount: 6
  }
};

export const historicalDuties: DutyRecord[] = [
  { id: 'duty002', date: '2026-06-18', shift: '夜班 (20:00 - 08:00)', alertCount: 5, reportCount: 2, processedCount: 5 },
  { id: 'duty003', date: '2026-06-17', shift: '白班 (08:00 - 20:00)', alertCount: 7, reportCount: 3, processedCount: 7 },
  { id: 'duty004', date: '2026-06-16', shift: '节假日全天', alertCount: 12, reportCount: 5, processedCount: 11 }
];
