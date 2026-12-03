export type MasterLang = 'en' | 'zh' | 'km';

const LANG_STORAGE_KEY = 'wingo_master1_lang';

export function getSavedMasterLang(): MasterLang {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'en' || raw === 'zh' || raw === 'km') return raw;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function saveMasterLang(lang: MasterLang): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

export const MASTER_LANGUAGES: { code: MasterLang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh', label: '简体中文', short: '中文' },
  { code: 'km', label: 'ខ្មែរ', short: 'ខ្មែរ' },
];

const DICT = {
  en: {
    portalTitle: 'Master 1 Portal',
    loadingPortal: 'Loading WinGo777 Master 1 Portal...',
    // Login
    loginTitle: 'Master 1 Login',
    loginSubtitle: 'Secure access for authorized Master accounts',
    masterUsername: 'Master Username',
    enterUsername: 'Enter your Master username',
    password: 'Password',
    enterPassword: 'Enter your password',
    adminIssuedCreds: 'Admin-issued credentials',
    loginButton: 'Log in to Master Dashboard',
    signingIn: 'Signing in...',
    noSelfReg: 'No self-registration. Contact your administrator for access.',
    enterUsernamePasswordErr: 'Please enter your Master username and password.',
    loginFailedErr: 'Unable to log in. Please verify your credentials.',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    // Navigation
    navDashboard: 'Master Dashboard',
    navFinancialReports: 'Customer Financial Reports',
    navCustomers: 'Registered Customers',
    navBettingHistory: 'Customer Betting History',
    navGameResults: 'Game Results History',
    changePassword: 'Change Password',
    logout: 'Logout',
    // Master Invitation Card
    masterAccount: 'Master 1 Account',
    readOnlyRoleBadge: 'Read-Only Reporting · Master 1 Only',
    invitationTitle: 'Your Invitation Code & Link',
    adminManagedReadOnly: 'Read-only (Admin managed)',
    invitationCode: 'Invitation Code',
    registrationLink: 'Registration Link',
    copyCode: 'Copy Code',
    copyLink: 'Copy Link',
    copied: 'Copied',
    // Dashboard Summary Cards
    totalCustomers: 'Total Customers',
    activeCustomers: 'Active Customers',
    customerDeposits: 'Customer Deposits',
    customerWithdrawals: 'Customer Withdrawals',
    pendingWithdrawals: 'Pending Withdrawals',
    bettingAmount: 'Total Betting Amount',
    bettingPayouts: 'Total Betting Payouts',
    completedCountLabel: 'completed',
    pendingCountLabel: 'pending',
    betsCountLabel: 'bets',
    wonCountLabel: 'won',
    // Financial Reports
    financialReportsTitle: 'Customer Financial Reports',
    financialReportsSubtitle: 'Read-only reconciled ledger and transaction reporting for your attributed customers.',
    readOnlyPolicyNotice: 'Read-Only Access: Master 1 accounts cannot deposit, withdraw, approve payouts, modify balances, or view sensitive banking details.',
    presetToday: 'Today',
    presetYesterday: 'Yesterday',
    preset7d: 'Last 7 Days',
    preset30d: 'Last 30 Days',
    presetAll: 'All Time',
    presetCustom: 'Custom Range',
    fromDate: 'From',
    toDate: 'To',
    applyFilters: 'Apply',
    netGamingResult: 'Net Gaming (Stakes - Payouts)',
    // Customers Table
    registeredCustomersTitle: 'Registered Customers',
    searchUsernamePlaceholder: 'Search customer username...',
    sortBy: 'Sort by',
    sortAttributedDesc: 'Newest Attributed',
    sortRegisteredDesc: 'Newest Registered',
    sortUsernameAsc: 'Username (A-Z)',
    sortDepositsDesc: 'Highest Deposits',
    sortWithdrawalsDesc: 'Highest Withdrawals',
    sortBettingDesc: 'Highest Betting',
    colUsername: 'Customer Username',
    colRegisteredAt: 'Registered Date',
    colAttributedAt: 'Attribution Date',
    colStatus: 'Status',
    colTotalDeposits: 'Total Deposits',
    colTotalWithdrawals: 'Completed Withdrawals',
    colPendingWithdrawals: 'Pending Withdrawals',
    colTotalBetting: 'Total Betting',
    colTotalPayouts: 'Settled Payouts',
    noCustomersYet: 'No customers have registered with your invitation link yet.',
    noCustomersMatch: 'No customers match your current filters.',
    // Betting History
    bettingHistoryTitle: 'Customer Betting History',
    bettingHistorySubtitle: 'Authoritative wagering records for players attributed to your Master 1 code.',
    searchRoundPlaceholder: 'Search round / period ID...',
    allGames: 'All Games',
    allStatuses: 'All Statuses',
    colGameType: 'Game Type',
    colPeriodId: 'Round / Period',
    colBetDateTime: 'Bet Date & Time',
    colSelection: 'Selection',
    colBetAmount: 'Bet Amount',
    colResult: 'Result',
    colBetStatus: 'Bet Status',
    colPayout: 'Settled Payout',
    noBetsFound: 'No customer betting records found for the selected filters.',
    // Game Results History
    gameResultsTitle: 'Game Results History',
    gameResultsSubtitle: 'Official published WinGo777 round outcomes matching the Game Page.',
    colResultDateTime: 'Result Date & Time',
    colWinningOutcome: 'Winning Outcome',
    colRoundStatus: 'Round Status',
    noResultsFound: 'No official settled rounds found for the selected filters.',
    // Game Names & Statuses
    game30s: 'WinGo 30 Seconds',
    game1m: 'WinGo 1 Minute',
    game3m: 'WinGo 3 Minutes',
    game5m: 'WinGo 5 Minutes',
    statusActive: 'Active',
    statusDisabled: 'Disabled',
    statusSuspended: 'Suspended',
    statusPending: 'Pending',
    statusWon: 'Won',
    statusLost: 'Lost',
    statusRefunded: 'Refunded',
    statusCancelled: 'Cancelled',
    statusSettled: 'Settled',
    // Pagination & Actions
    refresh: 'Refresh',
    loading: 'Loading...',
    showingPage: 'Page',
    of: 'of',
    totalRecords: 'total records',
    previous: 'Previous',
    next: 'Next',
    // Password Modal
    changePasswordTitle: 'Change Master Password',
    currentPassword: 'Current Password',
    newPassword: 'New Password (min 8 chars, letters + numbers)',
    confirmPassword: 'Confirm New Password',
    cancel: 'Cancel',
    updatePassword: 'Update Password',
    updating: 'Updating...',
    passwordMinLenErr: 'New password must be at least 8 characters.',
    passwordMismatchErr: 'New password and confirm password do not match.',
    passwordUpdatedMsg: 'Password updated successfully.',
    passwordUpdateFailedErr: 'Unable to change password.',
    loadError: 'Unable to load data right now.',
  },
  zh: {
    portalTitle: 'Master 1 管理门户',
    loadingPortal: '正在加载 WinGo777 Master 1 门户...',
    loginTitle: 'Master 1 登录',
    loginSubtitle: '授权代理账号安全登录',
    masterUsername: 'Master 用户名',
    enterUsername: '请输入您的 Master 用户名',
    password: '密码',
    enterPassword: '请输入您的密码',
    adminIssuedCreds: '管理员签发凭证',
    loginButton: '登录代理管理面板',
    signingIn: '正在登录...',
    noSelfReg: '不开放自助注册，请联系管理员获取账号。',
    enterUsernamePasswordErr: '请输入您的 Master 用户名和密码。',
    loginFailedErr: '无法登录，请核对您的账号密码。',
    showPassword: '显示密码',
    hidePassword: '隐藏密码',
    navDashboard: '代理管理面板',
    navFinancialReports: '客户财务报表',
    navCustomers: '注册客户列表',
    navBettingHistory: '投注记录',
    navGameResults: '游戏开奖结果',
    changePassword: '修改密码',
    logout: '退出登录',
    masterAccount: 'Master 1 账号',
    readOnlyRoleBadge: '只读报表权限 · 仅限 Master 1',
    invitationTitle: '您的邀请码与推广链接',
    adminManagedReadOnly: '只读（由管理员统一管理）',
    invitationCode: '邀请码',
    registrationLink: '注册链接',
    copyCode: '复制邀请码',
    copyLink: '复制链接',
    copied: '已复制',
    totalCustomers: '客户总数',
    activeCustomers: '活跃客户',
    customerDeposits: '客户存款总额',
    customerWithdrawals: '客户提款总额',
    pendingWithdrawals: '待处理提款',
    bettingAmount: '客户投注总额',
    bettingPayouts: '客户派彩总额',
    completedCountLabel: '已完成',
    pendingCountLabel: '待处理',
    betsCountLabel: '笔投注',
    wonCountLabel: '中奖',
    financialReportsTitle: '客户财务报表',
    financialReportsSubtitle: '名下归属客户的真实只读账本与交易统计汇总。',
    readOnlyPolicyNotice: '只读权限声明：Master 1 账号不可代客充值、提款、审核出款、调整余额或查看敏感银行卡详情。',
    presetToday: '今天',
    presetYesterday: '昨天',
    preset7d: '最近7天',
    preset30d: '最近30天',
    presetAll: '全部时间',
    presetCustom: '自定义日期',
    fromDate: '开始日期',
    toDate: '结束日期',
    applyFilters: '筛选',
    netGamingResult: '净盈亏（投注 - 派彩）',
    registeredCustomersTitle: '注册客户列表',
    searchUsernamePlaceholder: '搜索客户用户名...',
    sortBy: '排序方式',
    sortAttributedDesc: '最新归属',
    sortRegisteredDesc: '最新注册',
    sortUsernameAsc: '用户名 (A-Z)',
    sortDepositsDesc: '存款最高',
    sortWithdrawalsDesc: '提款最高',
    sortBettingDesc: '投注最高',
    colUsername: '客户用户名',
    colRegisteredAt: '注册日期',
    colAttributedAt: '归属日期',
    colStatus: '账号状态',
    colTotalDeposits: '存款总额',
    colTotalWithdrawals: '已完成提款',
    colPendingWithdrawals: '待处理提款',
    colTotalBetting: '投注总额',
    colTotalPayouts: '已结算派彩',
    noCustomersYet: '暂无客户通过您的邀请链接注册。',
    noCustomersMatch: '没有符合当前筛选条件的客户。',
    bettingHistoryTitle: '投注记录',
    bettingHistorySubtitle: '名下归属客户的真实投注与派彩明细。',
    searchRoundPlaceholder: '搜索期号...',
    allGames: '全部游戏',
    allStatuses: '全部状态',
    colGameType: '游戏类型',
    colPeriodId: '期号',
    colBetDateTime: '投注时间',
    colSelection: '投注内容',
    colBetAmount: '投注金额',
    colResult: '开奖结果',
    colBetStatus: '注单状态',
    colPayout: '派彩金额',
    noBetsFound: '当前筛选条件下暂无投注记录。',
    gameResultsTitle: '游戏开奖结果',
    gameResultsSubtitle: '与游戏前台及管理后台一致的官方已开奖期号记录。',
    colResultDateTime: '开奖时间',
    colWinningOutcome: '中奖号码与结果',
    colRoundStatus: '期号状态',
    noResultsFound: '当前筛选条件下暂无官方开奖记录。',
    game30s: 'WinGo 30秒',
    game1m: 'WinGo 1分钟',
    game3m: 'WinGo 3分钟',
    game5m: 'WinGo 5分钟',
    statusActive: '正常',
    statusDisabled: '已禁用',
    statusSuspended: '已停用',
    statusPending: '进行中',
    statusWon: '已中奖',
    statusLost: '未中奖',
    statusRefunded: '已退款',
    statusCancelled: '已取消',
    statusSettled: '已结算',
    refresh: '刷新',
    loading: '加载中...',
    showingPage: '第',
    of: '页 / 共',
    totalRecords: '条记录',
    previous: '上一页',
    next: '下一页',
    changePasswordTitle: '修改 Master 密码',
    currentPassword: '当前密码',
    newPassword: '新密码（至少8位，含字母和数字）',
    confirmPassword: '确认新密码',
    cancel: '取消',
    updatePassword: '确认修改',
    updating: '正在更新...',
    passwordMinLenErr: '新密码至少需要8个字符。',
    passwordMismatchErr: '两次输入的新密码不一致。',
    passwordUpdatedMsg: '密码更新成功。',
    passwordUpdateFailedErr: '无法修改密码。',
    loadError: '暂时无法加载数据。',
  },
  km: {
    portalTitle: 'ផ្ទាំង Master 1',
    loadingPortal: 'កំពុងផ្ទុកផ្ទាំង WinGo777 Master 1...',
    loginTitle: 'ចូលប្រព័ន្ធ Master 1',
    loginSubtitle: 'ការចូលប្រើប្រាស់សុវត្ថិភាពសម្រាប់គណនី Master ដែលមានសិទ្ធិ',
    masterUsername: 'ឈ្មោះអ្នកប្រើ Master',
    enterUsername: 'បញ្ចូលឈ្មោះអ្នកប្រើ Master របស់អ្នក',
    password: 'ពាក្យសម្ងាត់',
    enterPassword: 'បញ្ចូលពាក្យសម្ងាត់របស់អ្នក',
    adminIssuedCreds: 'ព័ត៌មានសម្គាល់ចេញដោយអ្នកគ្រប់គ្រង',
    loginButton: 'ចូលទៅកាន់ផ្ទាំងគ្រប់គ្រងមេ',
    signingIn: 'កំពុងចូល...',
    noSelfReg: 'មិនអាចចុះឈ្មោះដោយខ្លួនឯងបានទេ។ សូមទាក់ទងអ្នកគ្រប់គ្រង។',
    enterUsernamePasswordErr: 'សូមបញ្ចូលឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់ Master។',
    loginFailedErr: 'មិនអាចចូលប្រព័ន្ធបានទេ។ សូមពិនិត្យព័ត៌មានរបស់អ្នក។',
    showPassword: 'បង្ហាញពាក្យសម្ងាត់',
    hidePassword: 'លាក់ពាក្យសម្ងាត់',
    navDashboard: 'ផ្ទាំងគ្រប់គ្រងមេ',
    navFinancialReports: 'របាយការណ៍ហិរញ្ញវត្ថុអតិថិជន',
    navCustomers: 'បញ្ជីអតិថិជន',
    navBettingHistory: 'ប្រវត្តិភ្នាល់',
    navGameResults: 'លទ្ធផលហ្គេម',
    changePassword: 'ប្តូរពាក្យសម្ងាត់',
    logout: 'ចាកចេញ',
    masterAccount: 'គណនី Master 1',
    readOnlyRoleBadge: 'សិទ្ធិមើលរបាយការណ៍តែប៉ុណ្ណោះ · Master 1',
    invitationTitle: 'លេខកូដ និងតំណភ្ជាប់អញ្ជើញរបស់អ្នក',
    adminManagedReadOnly: 'សម្រាប់មើលតែប៉ុណ្ណោះ (គ្រប់គ្រងដោយអ្នកគ្រប់គ្រង)',
    invitationCode: 'លេខកូដអញ្ជើញ',
    registrationLink: 'តំណភ្ជាប់ចុះឈ្មោះ',
    copyCode: 'ចម្លងកូដ',
    copyLink: 'ចម្លងតំណ',
    copied: 'បានចម្លង',
    totalCustomers: 'ចំនួនអតិថិជនសរុប',
    activeCustomers: 'អតិថិជនសកម្ម',
    customerDeposits: 'ប្រាក់ដាក់របស់អតិថិជន',
    customerWithdrawals: 'ប្រាក់ដករបស់អតិថិជន',
    pendingWithdrawals: 'ប្រាក់ដកកំពុងរង់ចាំ',
    bettingAmount: 'ទឹកប្រាក់ភ្នាល់សរុប',
    bettingPayouts: 'ប្រាក់ឈ្នះសរុប',
    completedCountLabel: 'បានបញ្ចប់',
    pendingCountLabel: 'កំពុងរង់ចាំ',
    betsCountLabel: 'លើកភ្នាល់',
    wonCountLabel: 'ឈ្នះ',
    financialReportsTitle: 'របាយការណ៍ហិរញ្ញវត្ថុអតិថិជន',
    financialReportsSubtitle: 'របាយការណ៍ប្រតិបត្តិការសម្រាប់មើលតែប៉ុណ្ណោះរបស់អតិថិជនក្រោមលេខកូដអ្នក។',
    readOnlyPolicyNotice: 'សិទ្ធិមើលតែប៉ុណ្ណោះ៖ គណនី Master 1 មិនអាចដាក់ប្រាក់ ដកប្រាក់ អនុម័តការទូទាត់ កែប្រែសមតុល្យ ឬមើលព័ត៌មានធនាគារសម្ងាត់បានទេ។',
    presetToday: 'ថ្ងៃនេះ',
    presetYesterday: 'ម្សិលមិញ',
    preset7d: '៧ ថ្ងៃចុងក្រោយ',
    preset30d: '៣០ ថ្ងៃចុងក្រោយ',
    presetAll: 'គ្រប់ពេលវេលា',
    presetCustom: 'ជ្រើសរើសថ្ងៃ',
    fromDate: 'ចាប់ពី',
    toDate: 'ដល់',
    applyFilters: 'អនុវត្ត',
    netGamingResult: 'លទ្ធផលសុទ្ធ (ភ្នាល់ - ទូទាត់)',
    registeredCustomersTitle: 'បញ្ជីអតិថិជនបានចុះឈ្មោះ',
    searchUsernamePlaceholder: 'ស្វែងរកឈ្មោះអតិថិជន...',
    sortBy: 'តម្រៀបតាម',
    sortAttributedDesc: 'ភ្ជាប់ថ្មីបំផុត',
    sortRegisteredDesc: 'ចុះឈ្មោះថ្មីបំផុត',
    sortUsernameAsc: 'ឈ្មោះ (A-Z)',
    sortDepositsDesc: 'ប្រាក់ដាក់ច្រើនបំផុត',
    sortWithdrawalsDesc: 'ប្រាក់ដកច្រើនបំផុត',
    sortBettingDesc: 'ភ្នាល់ច្រើនបំផុត',
    colUsername: 'ឈ្មោះអតិថិជន',
    colRegisteredAt: 'ថ្ងៃចុះឈ្មោះ',
    colAttributedAt: 'ថ្ងៃភ្ជាប់គណនី',
    colStatus: 'ស្ថានភាព',
    colTotalDeposits: 'ប្រាក់ដាក់សរុប',
    colTotalWithdrawals: 'ប្រាក់ដកបានសម្រេច',
    colPendingWithdrawals: 'ប្រាក់ដកកំពុងរង់ចាំ',
    colTotalBetting: 'ភ្នាល់សរុប',
    colTotalPayouts: 'ប្រាក់ទូទាត់',
    noCustomersYet: 'មិនទាន់មានអតិថិជនចុះឈ្មោះតាមតំណភ្ជាប់របស់អ្នកនៅឡើយទេ។',
    noCustomersMatch: 'រកមិនឃើញអតិថិជនត្រូវតាមការស្វែងរកទេ។',
    bettingHistoryTitle: 'ប្រវត្តិភ្នាល់',
    bettingHistorySubtitle: 'កំណត់ត្រាភ្នាល់ពិតប្រាកដរបស់អតិថិជនដែលបានចុះឈ្មោះតាមកូដ Master 1 របស់អ្នក។',
    searchRoundPlaceholder: 'ស្វែងរកលេខជុំ...',
    allGames: 'ហ្គេមទាំងអស់',
    allStatuses: 'ស្ថានភាពទាំងអស់',
    colGameType: 'ប្រភេទហ្គេម',
    colPeriodId: 'លេខជុំ',
    colBetDateTime: 'ថ្ងៃ និងម៉ោងភ្នាល់',
    colSelection: 'ជម្រើសភ្នាល់',
    colBetAmount: 'ចំនួនទឹកប្រាក់ភ្នាល់',
    colResult: 'លទ្ធផល',
    colBetStatus: 'ស្ថានភាពភ្នាល់',
    colPayout: 'ប្រាក់ឈ្នះ',
    noBetsFound: 'រកមិនឃើញប្រវត្តិភ្នាល់សម្រាប់ការស្វែងរកនេះទេ។',
    gameResultsTitle: 'លទ្ធផលហ្គេម',
    gameResultsSubtitle: 'លទ្ធផលផ្លូវការនៃជុំ WinGo777 ដែលត្រូវគ្នានឹងទំព័រហ្គេម។',
    colResultDateTime: 'ថ្ងៃ និងម៉ោងចេញលទ្ធផល',
    colWinningOutcome: 'លេខ និងលទ្ធផលឈ្នះ',
    colRoundStatus: 'ស្ថានភាពជុំ',
    noResultsFound: 'រកមិនឃើញលទ្ធផលហ្គេមផ្លូវការទេ។',
    game30s: 'WinGo 30 វិនាទី',
    game1m: 'WinGo 1 នាទី',
    game3m: 'WinGo 3 នាទី',
    game5m: 'WinGo 5 នាទី',
    statusActive: 'សកម្ម',
    statusDisabled: 'បានបិទ',
    statusSuspended: 'បានផ្អាក',
    statusPending: 'កំពុងរង់ចាំ',
    statusWon: 'ឈ្នះ',
    statusLost: 'ចាញ់',
    statusRefunded: 'បានសងវិញ',
    statusCancelled: 'បានបោះបង់',
    statusSettled: 'បានទូទាត់',
    refresh: 'ផ្ទុកឡើងវិញ',
    loading: 'កំពុងផ្ទុក...',
    showingPage: 'ទំព័រ',
    of: 'នៃ',
    totalRecords: 'កំណត់ត្រាសរុប',
    previous: 'មុន',
    next: 'បន្ទាប់',
    changePasswordTitle: 'ប្តូរពាក្យសម្ងាត់ Master',
    currentPassword: 'ពាក្យសម្ងាត់បច្ចុប្បន្ន',
    newPassword: 'ពាក្យសម្ងាត់ថ្មី (យ៉ាងតិច 8 តួអក្សរ)',
    confirmPassword: 'បញ្ជាក់ពាក្យសម្ងាត់ថ្មី',
    cancel: 'បោះបង់',
    updatePassword: 'ធ្វើបច្ចុប្បន្នភាព',
    updating: 'កំពុងធ្វើបច្ចុប្បន្នភាព...',
    passwordMinLenErr: 'ពាក្យសម្ងាត់ថ្មីត្រូវតែមានយ៉ាងតិច 8 តួអក្សរ។',
    passwordMismatchErr: 'ពាក្យសម្ងាត់ថ្មី និងការបញ្ជាក់មិនដូចគ្នាទេ។',
    passwordUpdatedMsg: 'បានប្តូរពាក្យសម្ងាត់ដោយជោគជ័យ។',
    passwordUpdateFailedErr: 'មិនអាចប្តូរពាក្យសម្ងាត់បានទេ។',
    loadError: 'មិនអាចផ្ទុកទិន្នន័យបានទេឥឡូវនេះ។',
  },
} as const;

export type MasterI18nKey = keyof typeof DICT.en;

export function mt(lang: MasterLang, key: MasterI18nKey): string {
  return DICT[lang]?.[key] || DICT.en[key];
}

const LOCALE_MAP: Record<MasterLang, string> = {
  en: 'en-US',
  zh: 'zh-CN',
  km: 'km-KH',
};

export function formatMasterMoney(lang: MasterLang, amount: number, currency = 'USD'): string {
  const num = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(LOCALE_MAP[lang], {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num);
  } catch {
    return `${currency} ${num.toFixed(2)}`;
  }
}

export function formatMasterDate(lang: MasterLang, value: string | Date): string {
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '-';
  try {
    return new Intl.DateTimeFormat(LOCALE_MAP[lang], {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return d.toLocaleString();
  }
}

export function formatGameMode(lang: MasterLang, mode: string): string {
  if (mode === '30s') return mt(lang, 'game30s');
  if (mode === '1m') return mt(lang, 'game1m');
  if (mode === '3m') return mt(lang, 'game3m');
  if (mode === '5m') return mt(lang, 'game5m');
  return mode;
}

export function formatStatusLabel(lang: MasterLang, status: string): string {
  switch (status) {
    case 'active':
      return mt(lang, 'statusActive');
    case 'disabled':
      return mt(lang, 'statusDisabled');
    case 'suspended':
      return mt(lang, 'statusSuspended');
    case 'pending':
      return mt(lang, 'statusPending');
    case 'won':
      return mt(lang, 'statusWon');
    case 'lost':
      return mt(lang, 'statusLost');
    case 'refunded':
      return mt(lang, 'statusRefunded');
    case 'cancelled':
      return mt(lang, 'statusCancelled');
    case 'settled':
      return mt(lang, 'statusSettled');
    default:
      return status;
  }
}
