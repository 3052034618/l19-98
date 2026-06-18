import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import { formatHeat, getRelativeTime } from '@/utils';
import type { Alert } from '@/types';

interface AlertCardProps {
  alert: Alert;
}

const AlertCard: React.FC<AlertCardProps> = ({ alert }) => {
  const handleClick = () => {
    Taro.navigateTo({
      url: `/pages/alert-detail/index?id=${alert.id}`
    });
  };

  return (
    <View className={styles.card} onClick={handleClick}>
      <View className={styles.cardHeader}>
        <View className={styles.titleWrap}>
          <Text className={styles.title}>{alert.title}</Text>
          <View className={styles.leftBadges}>
            <Tag type="level" level={alert.level} />
            <Tag type="topic" text={alert.topicLabel} />
            {alert.isPushed && (
              <View style={{ display: 'flex', alignItems: 'center', gap: '6rpx' }}>
                <View className={styles.pushedDot}></View>
                <Text style={{ fontSize: '20rpx', color: '#10b981' }}>已推送</Text>
              </View>
            )}
          </View>
        </View>
        <View className={styles.heatBlock}>
          <Text className={styles.heatValue}>{formatHeat(alert.heat)}</Text>
          <Text className={styles.heatGrowth}>↑{alert.heatGrowth}</Text>
        </View>
      </View>

      <Text className={styles.summary}>{alert.mainDemand}</Text>

      <View className={styles.sourceTags}>
        {alert.sources.map((s) => (
          <Tag key={s} type="source" source={s} />
        ))}
      </View>

      <View className={styles.locationText}>
        <Text style={{ fontSize: '22rpx' }}>📍</Text>
        <Text>{alert.locationDetail}</Text>
      </View>

      <View className={styles.metaInfo}>
        <View className={styles.metaLeft}>
          <View className={styles.metaItem}>
            <Text>🕐</Text>
            <Text>{getRelativeTime(alert.firstTime)}首发</Text>
          </View>
          <View className={styles.metaItem}>
            <Text>📢</Text>
            <Text>转发{alert.forwardCount}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text>💬</Text>
            <Text>评论{alert.commentCount}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text>🏛️</Text>
            <Text>{alert.department}</Text>
          </View>
        </View>
        <Text style={{ fontSize: '22rpx', color: '#94a3b8' }}>已持续{alert.duration}</Text>
      </View>
    </View>
  );
};

export default AlertCard;
