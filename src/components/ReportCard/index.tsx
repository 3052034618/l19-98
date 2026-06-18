import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import Tag from '@/components/Tag';
import type { Report } from '@/types';

interface ReportCardProps {
  report: Report;
  onClick?: () => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ report, onClick }) => {
  return (
    <View
      className={classnames(styles.card, report.level !== 'normal' && styles[report.level])}
      onClick={onClick}
    >
      <View className={styles.cardHeader}>
        <View className={styles.titleWrap}>
          <Text className={styles.title}>{report.title}</Text>
          <View className={styles.badges}>
            <Tag type="level" level={report.level} />
            <Tag type="status" status={report.status} />
          </View>
        </View>
      </View>

      <View className={styles.metaRow}>
        <Text className={styles.metaLabel}>责任单位</Text>
        <Text className={styles.metaContent}>{report.responsibleUnit}</Text>
      </View>

      <View className={styles.metaRow}>
        <Text className={styles.metaLabel}>联系人</Text>
        <Text className={styles.metaContent}>
          {report.contactPerson} · {report.contactPhone}
        </Text>
      </View>

      {report.forwardTargets.length > 0 && (
        <View className={styles.forwardTargets}>
          {report.forwardTargets.map((t, idx) => (
            <View key={idx} className={styles.targetTag}>
              <Text>{t}</Text>
            </View>
          ))}
        </View>
      )}

      <View className={styles.timeInfo}>
        <Text>创建于 {report.createTime}</Text>
        <Text style={{ marginLeft: '24rpx' }}>更新于 {report.updateTime}</Text>
      </View>
    </View>
  );
};

export default ReportCard;
