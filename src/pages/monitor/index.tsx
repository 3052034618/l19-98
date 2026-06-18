import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import FilterBar from '@/components/FilterBar';
import TrendChart from '@/components/TrendChart';
import AlertCard from '@/components/AlertCard';
import { alerts, currentUser, filterConfig } from '@/data/mockData';
import { filterConfig as _filterConfig } from '@/data/mockData';

const MonitorPage: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    console.log('[Monitor] 页面加载，当前预警数:', alerts.length);
  }, []);

  const handleFilterChange = (key: 'district' | 'department' | 'topic', value: string) => {
    console.log('[Monitor] 筛选变更:', key, '=', value);
    if (key === 'district') setSelectedDistrict(value);
    if (key === 'department') setSelectedDepartment(value);
    if (key === 'topic') setSelectedTopic(value);
  };

  const filteredAlerts = useMemo(() => {
    return alerts.filter((a) => {
      const districtMatch =
        selectedDistrict === 'all' ||
        _filterConfig.districts.find((d) => d.value === selectedDistrict)?.label === a.district;
      const deptMatch =
        selectedDepartment === 'all' ||
        _filterConfig.departments.find((d) => d.value === selectedDepartment)?.label === a.department;
      const topicMatch = selectedTopic === 'all' || a.topic === selectedTopic;
      return districtMatch && deptMatch && topicMatch;
    });
  }, [selectedDistrict, selectedDepartment, selectedTopic]);

  const sortedAlerts = useMemo(
    () => [...filteredAlerts].sort((a, b) => b.heat - a.heat),
    [filteredAlerts]
  );

  const stats = useMemo(() => {
    const urgent = alerts.filter((a) => a.level === 'urgent').length;
    const important = alerts.filter((a) => a.level === 'important').length;
    const pushed = alerts.filter((a) => a.isPushed).length;
    const totalHeat = alerts.reduce((sum, a) => sum + a.heat, 0);

    const hours = ['06', '07', '08', '09', '10', '11', '12', '13', '14'];
    const trend = hours.map((h) => {
      const hourAlerts = alerts.filter((a) => {
        const hour = parseInt(a.firstTime.split(' ')[1].split(':')[0]);
        return hour <= parseInt(h);
      });
      const heat = Math.floor((hourAlerts.reduce((s, a) => s + a.heat, 0) / totalHeat) * 8000 + Math.random() * 2000);
      return {
        hour: h + ':00',
        count: hourAlerts.length * 80,
        heat
      };
    });

    return { urgent, important, pushed, trend };
  }, []);

  const onPullDownRefresh = () => {
    console.log('[Monitor] 下拉刷新');
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success', duration: 1500 });
    }, 1000);
  };

  const handleNotify = () => {
    console.log('[Monitor] 点击通知入口');
    Taro.showToast({ title: `共${stats.pushed}条推送`, icon: 'none' });
  };

  const now = new Date();
  const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 星期${'日一二三四五六'[now.getDay()]}`;

  return (
    <ScrollView className={styles.page} scrollY enablePullDownRefresh onPullDownRefresh={onPullDownRefresh} refresherTriggered={refreshing}>
      <View className={styles.header}>
        <View className={styles.headerTop}>
          <Text className={styles.dateText}>{dateStr}</Text>
          <View className={styles.notifyIcon} onClick={handleNotify}>
            <Text style={{ fontSize: '28rpx', color: '#fff' }}>🔔</Text>
            {stats.pushed > 0 && <Text className={styles.badge}>{stats.pushed}</Text>}
          </View>
        </View>
        <View className={styles.dutyInfo}>
          <Image className={styles.avatar} src={currentUser.avatar} mode="aspectFill" />
          <View className={styles.dutyText}>
            <Text className={styles.dutyName}>{currentUser.name} 值班中</Text>
            <Text className={styles.dutyShift}>
              {currentUser.dutyToday.shift} · {currentUser.department}
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.pushBanner}>
        <View className={styles.pushIcon}>
          <Text>🚨</Text>
        </View>
        <View className={styles.pushContent}>
          <Text className={styles.pushTitle}>今日实时推送已开启</Text>
          <Text className={styles.pushDesc}>
            已推送 {stats.pushed} 条预警 · 夜间值守模式自动激活中
          </Text>
        </View>
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>筛选条件</Text>
        <Text className={styles.count}>
          共 {sortedAlerts.length} 条预警
        </Text>
      </View>

      <View className={styles.filterWrap}>
        <FilterBar
          selectedDistrict={selectedDistrict}
          selectedDepartment={selectedDepartment}
          selectedTopic={selectedTopic}
          onChange={handleFilterChange}
        />
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>热度趋势</Text>
        <Text className={styles.count}>06:00 - 14:00</Text>
      </View>

      <View style={{ padding: '0 32rpx' }}>
        <TrendChart
          trend={stats.trend}
          totalAlerts={alerts.length}
          urgentCount={stats.urgent}
          importantCount={stats.important}
          pushedCount={stats.pushed}
        />
      </View>

      <View className={styles.sectionTitle}>
        <Text className={styles.title}>预警列表</Text>
        <Text className={styles.count}>按热度排序</Text>
      </View>

      <View className={styles.alertList}>
        {sortedAlerts.length > 0 ? (
          sortedAlerts.map((alert) => <AlertCard key={alert.id} alert={alert} />)
        ) : (
          <View className={styles.emptyTip}>
            <Text className={styles.emptyIcon}>📋</Text>
            <Text className={styles.emptyText}>当前筛选条件下暂无预警</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default MonitorPage;
