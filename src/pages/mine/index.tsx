import React, { useMemo, useEffect } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { currentUser, historicalDuties, reports, alerts } from '@/data/mockData';

const MinePage: React.FC = () => {
  useEffect(() => {
    console.log('[Mine] 页面加载，用户:', currentUser.name);
  }, []);

  const stats = useMemo(() => {
    const totalReports = reports.length;
    const forwarded = reports.filter((r) => r.status === 'forwarded').length;
    const avgResponse = '12分钟';
    const processRate = Math.round((currentUser.dutyToday.processedCount / Math.max(currentUser.dutyToday.alertCount, 1)) * 100) + '%';
    return { totalReports, forwarded, avgResponse, processRate };
  }, []);

  const menuItems = [
    { icon: '🔔', color: 'blue', text: '推送设置', badge: '已开启夜间模式' },
    { icon: '🎯', color: 'green', text: '主题偏好设置', desc: '8个已订阅' },
    { icon: '📊', color: 'orange', text: '值班统计报表', desc: '' },
    { icon: '🔐', color: 'purple', text: '账号与安全', desc: '' },
    { icon: '❓', color: 'gray', text: '帮助与反馈', desc: '' },
    { icon: 'ℹ️', color: 'gray', text: '关于舆情值班通', desc: 'v1.0.0' }
  ];

  const handleMenuClick = (text: string) => {
    console.log('[Mine] 点击菜单:', text);
    Taro.showToast({ title: `${text}功能开发中`, icon: 'none' });
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <Image className={styles.avatar} src={currentUser.avatar} mode="aspectFill" />
          <View className={styles.userText}>
            <Text className={styles.userName}>{currentUser.name}</Text>
            <Text className={styles.userTitle}>{currentUser.title}</Text>
            <Text className={styles.userDept}>{currentUser.department}</Text>
          </View>
          <View className={styles.editIcon} onClick={() => handleMenuClick('编辑资料')}>
            <Text>✏️</Text>
          </View>
        </View>
      </View>

      <View className={styles.todayStats}>
        <Text className={styles.statsTitle}>今日值班概览</Text>
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={`${styles.statValue} ${styles.primary}`}>
              {currentUser.dutyToday.alertCount}
            </Text>
            <Text className={styles.statLabel}>预警总数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={`${styles.statValue} ${styles.danger}`}>
              {alerts.filter((a) => a.level === 'urgent').length}
            </Text>
            <Text className={styles.statLabel}>紧急预警</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={`${styles.statValue} ${styles.warning}`}>
              {currentUser.dutyToday.reportCount}
            </Text>
            <Text className={styles.statLabel}>生成快报</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={`${styles.statValue} ${styles.success}`}>{stats.processRate}</Text>
            <Text className={styles.statLabel}>处置率</Text>
          </View>
        </View>

        <View className={styles.dutyInfoRow}>
          <View className={styles.dutyTime}>
            <Text>🕐</Text>
            <Text>{currentUser.dutyToday.shift}</Text>
          </View>
          <View className={styles.dutyStatus}>值班中</View>
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>
            <View className={styles.cardIcon}>📅</View>
            <Text>历史值班记录</Text>
          </Text>
          <View className={styles.moreLink} onClick={() => handleMenuClick('更多值班记录')}>
            <Text>查看全部</Text>
            <Text>›</Text>
          </View>
        </View>
        <View className={styles.dutyList}>
          {historicalDuties.map((d) => {
            const [y, m, day] = d.date.split('-');
            return (
              <View key={d.id} className={styles.dutyItem}>
                <View className={styles.dutyItemLeft}>
                  <View className={styles.dutyDate}>
                    <Text className={styles.day}>{parseInt(day)}</Text>
                    <Text className={styles.month}>{parseInt(m)}月</Text>
                  </View>
                  <View className={styles.dutyMeta}>
                    <Text className={styles.shift}>{d.shift}</Text>
                    <Text className={styles.summary}>
                      {d.alertCount}条预警 · {d.reportCount}份快报 · 处置{d.processedCount}条
                    </Text>
                  </View>
                </View>
                <View className={styles.dutyStatsMini}>
                  <View className={styles.mini}>
                    <Text className={styles.value}>{d.alertCount}</Text>
                    <Text className={styles.label}>预警</Text>
                  </View>
                  <View className={styles.mini}>
                    <Text className={styles.value}>{d.reportCount}</Text>
                    <Text className={styles.label}>快报</Text>
                  </View>
                  <View className={styles.mini}>
                    <Text className={styles.value}>
                      {Math.round((d.processedCount / Math.max(d.alertCount, 1)) * 100)}%
                    </Text>
                    <Text className={styles.label}>处置率</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>
            <View className={styles.cardIcon}>📈</View>
            <Text>数据统计（累计）</Text>
          </Text>
        </View>
        <View style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16rpx' }}>
          {[
            { label: '生成快报', value: stats.totalReports + '份', color: '#1e40af' },
            { label: '已转发', value: stats.forwarded + '份', color: '#10b981' },
            { label: '平均响应', value: stats.avgResponse, color: '#f97316' },
            { label: '值班天数', value: '128天', color: '#8b5cf6' }
          ].map((s) => (
            <View
              key={s.label}
              style={{
                padding: '24rpx',
                background: `linear-gradient(135deg, ${s.color}08, ${s.color}03)`,
                borderRadius: '16rpx',
                border: `1rpx solid ${s.color}15`
              }}
            >
              <Text style={{ fontSize: '36rpx', fontWeight: 700, color: s.color, display: 'block', lineHeight: 1.2 }}>
                {s.value}
              </Text>
              <Text style={{ fontSize: '22rpx', color: '#94a3b8', marginTop: '8rpx', display: 'block' }}>
                {s.label}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.sectionCard}>
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>
            <View className={styles.cardIcon}>⚙️</View>
            <Text>设置与帮助</Text>
          </Text>
        </View>
        <View className={styles.menuList}>
          {menuItems.map((m) => (
            <View key={m.text} className={styles.menuItem} onClick={() => handleMenuClick(m.text)}>
              <View className={`${styles.menuIcon} ${styles[m.color]}`}>
                <Text>{m.icon}</Text>
              </View>
              <Text className={styles.menuText}>{m.text}</Text>
              <View className={styles.menuArrow}>
                {m.badge && <Text className={styles.menuBadge}>{m.badge}</Text>}
                {m.desc && <Text style={{ color: '#94a3b8', fontSize: '22rpx' }}>{m.desc}</Text>}
                <Text>›</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={{ textAlign: 'center', padding: '48rpx 32rpx 24rpx' }}>
        <Text style={{ fontSize: '20rpx', color: '#cbd5e1' }}>
          舆情值班通 v1.0.0 · 为政务新媒体值守而生
        </Text>
      </View>
    </View>
  );
};

export default MinePage;
