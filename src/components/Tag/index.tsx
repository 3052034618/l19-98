import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { getLevelColor, getSourceColor, getSourceLabel, getLevelLabel } from '@/utils';
import type { AlertLevel, DataSource } from '@/types';

interface TagProps {
  type: 'level' | 'source' | 'topic' | 'status';
  level?: AlertLevel;
  source?: DataSource;
  text?: string;
  status?: 'draft' | 'submitted' | 'forwarded';
}

const Tag: React.FC<TagProps> = ({ type, level, source, text, status }) => {
  if (type === 'level' && level) {
    return (
      <View className={classnames(styles.tag, styles[level])}>
        <Text>{getLevelLabel(level)}</Text>
      </View>
    );
  }

  if (type === 'source' && source) {
    return (
      <View
        className={classnames(styles.tag, styles.source)}
        style={{ color: getSourceColor(source), background: `${getSourceColor(source)}15` }}
      >
        <Text>{getSourceLabel(source)}</Text>
      </View>
    );
  }

  if (type === 'topic' && text) {
    return (
      <View className={classnames(styles.tag, styles.topic)}>
        <Text>{text}</Text>
      </View>
    );
  }

  if (type === 'status' && status) {
    const statusMap = {
      draft: { label: '草稿', color: '#64748b', bg: 'rgba(100,116,139,0.1)' },
      submitted: { label: '已提交', color: '#f97316', bg: 'rgba(249,115,22,0.1)' },
      forwarded: { label: '已转发', color: '#10b981', bg: 'rgba(16,185,129,0.1)' }
    };
    const cfg = statusMap[status];
    return (
      <View
        className={classnames(styles.tag, styles.source)}
        style={{ color: cfg.color, background: cfg.bg }}
      >
        <Text>{cfg.label}</Text>
      </View>
    );
  }

  return null;
};

export default Tag;
