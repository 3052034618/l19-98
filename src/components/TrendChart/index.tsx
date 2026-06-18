import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import type { HourlyTrend } from '@/types';
import { formatHeat } from '@/utils';

interface TrendChartProps {
  trend: HourlyTrend[];
  totalAlerts: number;
  urgentCount: number;
  importantCount: number;
  pushedCount: number;
}

const TrendChart: React.FC<TrendChartProps> = ({
  trend,
  totalAlerts,
  urgentCount,
  importantCount,
  pushedCount
}) => {
  const maxHeat = Math.max(...trend.map((t) => t.heat), 1);
  const maxBarHeight = 160;

  return (
    <View className={styles.chartCard}>
      <View className={styles.chartHeader}>
        <View>
          <Text className={styles.chartTitle}>今日舆情热度趋势</Text>
          <Text className={styles.chartSubtitle}>  按小时汇总全网相关内容</Text>
        </View>
        <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
          <View
            style={{
              width: '24rpx',
              height: '12rpx',
              background: 'linear-gradient(90deg, #3b82f6, #ef4444)',
              borderRadius: '4rpx'
            }}
          ></View>
          <Text style={{ fontSize: '20rpx', color: '#94a3b8' }}>热度值</Text>
        </View>
      </View>

      <View className={styles.chartArea}>
        <View className={styles.chartBars}>
          {trend.map((item, idx) => {
            const height = (item.heat / maxHeat) * maxBarHeight;
            const isHot = item.heat / maxHeat > 0.7;
            return (
              <View key={idx} className={styles.barItem}>
                <Text className={classnames(styles.barValue, isHot && styles.hot)}>
                  {item.heat > 999 ? Math.round(item.heat / 1000) + 'k' : item.heat}
                </Text>
                <View
                  className={classnames(styles.bar, isHot && styles.hot)}
                  style={{ height: `${height}rpx`, minHeight: '8rpx' }}
                ></View>
                <Text className={styles.barLabel}>{item.hour.slice(0, 2)}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <View className={styles.summaryStats}>
        <View className={styles.statItem}>
          <Text className={styles.statValue}>{totalAlerts}</Text>
          <Text className={styles.statLabel}>监测预警</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={classnames(styles.statValue, styles.danger)}>{urgentCount}</Text>
          <Text className={styles.statLabel}>紧急预警</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={classnames(styles.statValue, styles.warning)}>{importantCount}</Text>
          <Text className={styles.statLabel}>重要预警</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={classnames(styles.statValue, styles.success)}>{pushedCount}</Text>
          <Text className={styles.statLabel}>已推送</Text>
        </View>
      </View>
    </View>
  );
};

export default TrendChart;
