import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import { alerts } from '@/data/mockData';
import { getLevelLabel, getLevelColor, formatHeat, getSourceLabel, getSourceColor } from '@/utils';
import type { Alert } from '@/types';

const STORAGE_KEY_ALERT_ID = 'yuqing_pending_alert_id';
const STORAGE_KEY_REPORTS = 'yuqing_reports_history';

const AlertDetailPage: React.FC = () => {
  const router = useRouter();
  const [alert, setAlert] = useState<Alert | null>(null);

  useEffect(() => {
    const id = router.params.id;
    console.log('[AlertDetail] 加载预警ID:', id);
    const found = alerts.find((a) => a.id === id);
    if (found) {
      setAlert(found);
    } else {
      setAlert(alerts[0]);
      console.warn('[AlertDetail] 未找到预警，使用默认');
    }
  }, [router.params.id]);

  const hasExistingReport = useMemo(() => {
    if (!alert) return null;
    try {
      const storedReports = Taro.getStorageSync(STORAGE_KEY_REPORTS);
      const reportList = Array.isArray(storedReports) && storedReports.length > 0 ? storedReports : [];
      return reportList.find((r: any) => r.alertId === alert.id);
    } catch (e) {
      return null;
    }
  }, [alert]);

  const handleGenerateReport = () => {
    if (!alert) return;
    console.log('[AlertDetail] 生成快报，预警ID:', alert.id);
    const existing = hasExistingReport;
    Taro.showModal({
      title: existing ? '已有快报记录' : '一键生成快报',
      content: existing
        ? '该预警已生成过快报，是否前往快报页面查看/编辑？'
        : '系统将根据预警信息自动填充快报内容，您只需补充现场核实情况和处置建议，是否继续？',
      confirmText: existing ? '查看快报' : '立即生成',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          try {
            Taro.setStorageSync(STORAGE_KEY_ALERT_ID, alert.id);
            console.log('[AlertDetail] 已写入待填充预警ID:', alert.id);
          } catch (e) {
            console.error('[AlertDetail] 写入预警ID失败:', e);
          }
          Taro.switchTab({
            url: '/pages/report/index',
            success: () => {
              console.log('[AlertDetail] 跳转到快报页面');
            }
          });
        }
      }
    });
  };

  const handleShare = () => {
    console.log('[AlertDetail] 分享预警');
    Taro.showToast({ title: '分享链接已复制', icon: 'success' });
  };

  if (!alert) {
    return (
      <View style={{ padding: '100rpx 32rpx', textAlign: 'center' }}>
        <Text style={{ color: '#94a3b8' }}>加载中...</Text>
      </View>
    );
  }

  const levelColor = getLevelColor(alert.level);

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.heatFloat}>
          <Text className={styles.heatValue}>{formatHeat(alert.heat)}</Text>
          <View>
            <Text className={styles.heatGrowth}>↑{alert.heatGrowth}</Text>
          </View>
        </View>

        <View
          className={styles.levelBadge}
          style={{ background: `${levelColor}30`, border: `1rpx solid ${levelColor}60` }}
        >
          <Text style={{ color: levelColor, fontWeight: 600 }}>{getLevelLabel(alert.level)}预警</Text>
        </View>

        <Text className={styles.title}>{alert.title}</Text>

        <View className={styles.headerMeta}>
          <View className={styles.metaItem}>
            <Text>🕐</Text>
            <Text>首发：{alert.firstTime.split(' ')[1]}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text>⏱️</Text>
            <Text>已持续：{alert.duration}</Text>
          </View>
          <View className={styles.metaItem}>
            <Text>📊</Text>
            <Text>
              {alert.totalCount}条 · 转{alert.forwardCount} · 评{alert.commentCount}
            </Text>
          </View>
        </View>
      </View>

      <View className={styles.contentWrap}>
        <View className={styles.card}>
          <View className={styles.cardTitle}>
            <View className={styles.icon}>📋</View>
            <Text>核心信息</Text>
          </View>

          <View className={styles.infoGrid}>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>舆情主题</Text>
              <Text className={styles.infoValue}>{alert.topicLabel}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>涉事辖区</Text>
              <Text className={styles.infoValue}>{alert.district}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>责任部门</Text>
              <Text className={styles.infoValue}>{alert.department}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>推送状态</Text>
              <Text className={styles.infoValue}>
                {alert.isPushed ? `已推送 (${alert.pushTime?.split(' ')[1]})` : '待推送'}
              </Text>
            </View>
          </View>

          <View className={styles.locationBox}>
            <Text className={styles.locationTitle}>
              <Text className={styles.locationIcon}>📍</Text>
              {alert.location}
            </Text>
            <Text className={styles.locationDesc}>{alert.locationDetail}</Text>
          </View>
        </View>

        <View className={styles.card}>
          <View className={styles.cardTitle}>
            <View className={styles.icon}>💬</View>
            <Text>主要诉求</Text>
          </View>
          <Text className={styles.demandText}>{alert.mainDemand}</Text>
          <View style={{ marginTop: '24rpx' }}>
            <Text style={{ fontSize: '24rpx', color: '#94a3b8' }}>数据来源：</Text>
            <View className={styles.sourceList}>
              {alert.sources.map((s) => (
                <Tag key={s} type="source" source={s} />
              ))}
            </View>
          </View>
        </View>

        {alert.forwards.length > 0 && (
          <View className={styles.card}>
            <View className={styles.cardTitle}>
              <View className={styles.icon}>📢</View>
              <Text>传播链路</Text>
              <Text style={{ fontSize: '22rpx', color: '#94a3b8', marginLeft: 'auto', fontWeight: 400 }}>
                共{alert.forwardCount}次转发
              </Text>
            </View>
            <View className={styles.forwardTimeline}>
              {alert.forwards.map((f) => (
                <View key={f.id} className={styles.timelineItem}>
                  <View className={styles.tlHeader}>
                    <Text className={styles.tlPlatform}>{f.platform}</Text>
                    <Text className={styles.tlTime}>{f.time.split(' ')[1]}</Text>
                  </View>
                  <Text className={styles.tlUser}>@ {f.user}</Text>
                  <View className={styles.tlContent}>
                    <Text>{f.content}</Text>
                  </View>
                  <Text className={styles.tlCount}>🔄 被转发 {f.count} 次</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View className={styles.card}>
          <View className={styles.cardTitle}>
            <View className={styles.icon}>⭐</View>
            <Text>代表性留言</Text>
            <Text style={{ fontSize: '22rpx', color: '#94a3b8', marginLeft: 'auto', fontWeight: 400 }}>
              共{alert.commentCount}条评论
            </Text>
          </View>
          <View className={styles.commentList}>
            {alert.comments.map((c) => (
              <View key={c.id} className={styles.commentItem}>
                <View className={styles.commentHeader}>
                  <View className={styles.commentUser}>
                    <View className={styles.userAvatar}>
                      <Text>{c.user.slice(0, 1)}</Text>
                    </View>
                    <Text className={styles.userName}>{c.user}</Text>
                    <Tag type="source" source={c.source} />
                  </View>
                </View>
                <Text className={styles.commentContent}>{c.content}</Text>
                <View className={styles.commentFooter}>
                  <Text className={styles.commentTime}>{c.time.split(' ')[1]}</Text>
                  <Text className={styles.commentLikes}>❤️ {c.likes}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button className={styles.secondaryBtn} onClick={handleShare}>
          <Text>🔗 分享</Text>
        </Button>
        <Button className={styles.primaryBtn} onClick={handleGenerateReport}>
          <Text>📝</Text>
          <Text>{hasExistingReport ? '查看/编辑快报' : '一键生成快报'}</Text>
        </Button>
      </View>
    </View>
  );
};

export default AlertDetailPage;
