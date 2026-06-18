import type { AlertLevel, DataSource, TopicType } from '@/types';

export const getLevelLabel = (level: AlertLevel): string => {
  const map: Record<AlertLevel, string> = {
    urgent: '紧急',
    important: '重要',
    normal: '一般',
    notice: '提示'
  };
  return map[level];
};

export const getLevelColor = (level: AlertLevel): string => {
  const map: Record<AlertLevel, string> = {
    urgent: '#ef4444',
    important: '#f97316',
    normal: '#3b82f6',
    notice: '#64748b'
  };
  return map[level];
};

export const getSourceLabel = (source: DataSource): string => {
  const map: Record<DataSource, string> = {
    bbs: '本地论坛',
    video: '短视频同城',
    politics: '问政平台',
    news: '新闻评论'
  };
  return map[source];
};

export const getSourceColor = (source: DataSource): string => {
  const map: Record<DataSource, string> = {
    bbs: '#8b5cf6',
    video: '#ec4899',
    politics: '#0ea5e9',
    news: '#14b8a6'
  };
  return map[source];
};

export const getTopicLabel = (topic: TopicType): string => {
  const map: Record<TopicType, string> = {
    water_electricity: '停水停电',
    traffic: '交通拥堵',
    campus_safety: '校园安全',
    service_complaint: '窗口服务投诉',
    environment: '环境污染',
    health: '医疗卫生',
    housing: '物业管理',
    labor: '劳资纠纷'
  };
  return map[topic];
};

export const formatHeat = (heat: number): string => {
  if (heat >= 10000) {
    return (heat / 10000).toFixed(1) + '万';
  }
  return heat.toString();
};

export const formatTime = (timeStr: string): string => {
  return timeStr;
};

export const getRelativeTime = (timeStr: string): string => {
  const now = new Date();
  const target = new Date(timeStr);
  const diff = now.getTime() - target.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}小时前`;
  const days = Math.floor(hours / 24);
  return `${days}天前`;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};
