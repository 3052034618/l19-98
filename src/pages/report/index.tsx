import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, Input, Textarea, Button, ScrollView } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import ReportCard from '@/components/ReportCard';
import Tag from '@/components/Tag';
import { reports as mockReports, alerts, currentUser } from '@/data/mockData';
import { getLevelLabel } from '@/utils';
import type { Report, AlertLevel, Alert } from '@/types';
import { generateId } from '@/utils';

const FORWARD_TARGETS = [
  '王副市长',
  '李副市长',
  '张秘书长',
  '应急管理局',
  '市委办公室',
  '市政府办公室',
  '宣传部',
  '网信办',
  '应急指挥群',
  '舆情工作群'
];

const STORAGE_KEY_REPORTS = 'yuqing_reports_history';
const STORAGE_KEY_ALERT_ID = 'yuqing_pending_alert_id';

const ReportPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'new' | 'history'>('new');
  const [reports, setReports] = useState<Report[]>([]);

  const [title, setTitle] = useState<string>('');
  const [level, setLevel] = useState<AlertLevel>('important');
  const [sceneVerify, setSceneVerify] = useState<string>('');
  const [responsibleUnit, setResponsibleUnit] = useState<string>('');
  const [contactPerson, setContactPerson] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [suggestedResponse, setSuggestedResponse] = useState<string>('');
  const [additionalNotes, setAdditionalNotes] = useState<string>('');
  const [selectedTargets, setSelectedTargets] = useState<string[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [currentAlertId, setCurrentAlertId] = useState<string | null>(null);
  const [fillTip, setFillTip] = useState<string>('');

  useEffect(() => {
    loadReportsFromStorage();
  }, []);

  useDidShow(() => {
    loadReportsFromStorage();
    checkPendingAlertAndFill();
  });

  const loadReportsFromStorage = () => {
    try {
      const stored = Taro.getStorageSync(STORAGE_KEY_REPORTS);
      if (stored && Array.isArray(stored) && stored.length > 0) {
        setReports(stored);
        console.log('[Report] 从本地存储加载快报:', stored.length, '条');
      } else {
        setReports(mockReports);
        saveReportsToStorage(mockReports);
        console.log('[Report] 首次加载，使用Mock快报');
      }
    } catch (e) {
      console.error('[Report] 读取本地存储失败:', e);
      setReports(mockReports);
    }
  };

  const saveReportsToStorage = (list: Report[]) => {
    try {
      Taro.setStorageSync(STORAGE_KEY_REPORTS, list);
    } catch (e) {
      console.error('[Report] 保存本地存储失败:', e);
    }
  };

  const checkPendingAlertAndFill = () => {
    try {
      const pendingAlertId = Taro.getStorageSync(STORAGE_KEY_ALERT_ID);
      if (pendingAlertId && typeof pendingAlertId === 'string') {
        Taro.removeStorageSync(STORAGE_KEY_ALERT_ID);
        const alert = alerts.find((a) => a.id === pendingAlertId);
        if (alert) {
          console.log('[Report] 检测到待填充预警:', alert.title);
          fillFormFromAlert(alert);
          setActiveTab('new');
        }
      }
    } catch (e) {
      console.error('[Report] 检查待填充预警失败:', e);
    }
  };

  const fillFormFromAlert = (alert: Alert) => {
    setCurrentAlertId(alert.id);
    setTitle(`关于${alert.topicLabel}情况的快报`);
    setLevel(alert.level);
    setResponsibleUnit(alert.department);
    setSceneVerify(
      `经初步核实，${alert.location}${alert.locationDetail}发生${alert.topicLabel}相关事件。${alert.mainDemand.slice(0, 80)}...请责任单位立即核实并报送具体情况。`
    );
    setSuggestedResponse(
      `建议${alert.department}立即组织力量处置，第一时间通过官方渠道发布权威信息回应群众关切，避免舆情进一步发酵。处置进展请于2小时内反馈。`
    );
    setAdditionalNotes(
      `关联预警：${alert.title}（首发时间：${alert.firstTime}，热度：${alert.heat}）`
    );
    setFillTip(`已自动从「${alert.topicLabel}」预警填充快报内容`);
    Taro.showToast({ title: '已自动填充预警信息', icon: 'success', duration: 1800 });
    setTimeout(() => setFillTip(''), 4000);
  };

  const onPullDownRefresh = () => {
    console.log('[Report] 下拉刷新');
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 800);
  };

  const handleCreateNew = () => {
    console.log('[Report] 创建新快报，自动填充最新预警');
    const latestAlert = alerts[0];
    if (latestAlert) {
      fillFormFromAlert(latestAlert);
    } else {
      Taro.showToast({ title: '暂无可关联的预警', icon: 'none' });
    }
  };

  const handleToggleTarget = (target: string) => {
    setSelectedTargets((prev) =>
      prev.includes(target) ? prev.filter((t) => t !== target) : [...prev, target]
    );
    console.log('[Report] 转发目标更新:', selectedTargets);
  };

  const validateForm = (): boolean => {
    if (!title.trim()) {
      Taro.showToast({ title: '请填写快报标题', icon: 'none' });
      return false;
    }
    if (!sceneVerify.trim()) {
      Taro.showToast({ title: '请填写现场核实情况', icon: 'none' });
      return false;
    }
    if (!responsibleUnit.trim()) {
      Taro.showToast({ title: '请填写责任单位', icon: 'none' });
      return false;
    }
    if (!suggestedResponse.trim()) {
      Taro.showToast({ title: '请填写建议口径', icon: 'none' });
      return false;
    }
    return true;
  };

  const handlePreview = () => {
    if (!validateForm()) return;
    console.log('[Report] 预览快报');
    setShowPreview(true);
  };

  const handleSubmit = (type: 'save' | 'submit' | 'forward') => {
    if (!validateForm()) return;
    console.log('[Report] 提交快报，类型:', type);

    const now = new Date();
    const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const status: Report['status'] =
      type === 'forward' ? 'forwarded' : type === 'submit' ? 'submitted' : 'draft';

    const newReport: Report = {
      id: generateId(),
      alertId: currentAlertId || alerts[0]?.id,
      title: title.trim(),
      level,
      createTime: timeStr,
      updateTime: timeStr,
      sceneVerify: sceneVerify.trim(),
      responsibleUnit: responsibleUnit.trim(),
      contactPerson: contactPerson.trim(),
      contactPhone: contactPhone.trim(),
      suggestedResponse: suggestedResponse.trim(),
      additionalNotes: additionalNotes.trim(),
      status,
      forwardTargets: type === 'forward' ? [...selectedTargets] : []
    };

    const newList = [newReport, ...reports];
    setReports(newList);
    saveReportsToStorage(newList);

    const tips = {
      save: '已保存为草稿',
      submit: '已提交，请等待审核',
      forward: `已转发给${selectedTargets.length}个对象`
    };

    Taro.showModal({
      title: type === 'forward' ? '转发成功' : tips[type],
      content:
        type === 'forward'
          ? `快报《${title}》已成功转发至：${selectedTargets.join('、')}，请注意查看反馈。`
          : `快报已${tips[type]}，可在历史记录中查看。`,
      showCancel: false,
      confirmText: '好的',
      success: () => {
        if (type !== 'save') {
          setActiveTab('history');
        }
        resetForm();
      }
    });
  };

  const resetForm = () => {
    setTitle('');
    setLevel('important');
    setSceneVerify('');
    setResponsibleUnit('');
    setContactPerson('');
    setContactPhone('');
    setSuggestedResponse('');
    setAdditionalNotes('');
    setSelectedTargets([]);
    setShowPreview(false);
    setCurrentAlertId(null);
    setFillTip('');
  };

  const stats = useMemo(
    () => ({
      total: reports.length,
      forwarded: reports.filter((r) => r.status === 'forwarded').length,
      submitted: reports.filter((r) => r.status === 'submitted').length,
      draft: reports.filter((r) => r.status === 'draft').length
    }),
    [reports]
  );

  const now = new Date();
  const timeStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  return (
    <ScrollView
      className={styles.page}
      scrollY
      enablePullDownRefresh
      onPullDownRefresh={onPullDownRefresh}
      refresherTriggered={refreshing}
    >
      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, activeTab === 'new' && styles.active)}
          onClick={() => setActiveTab('new')}
        >
          <Text>新建快报</Text>
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'history' && styles.active)}
          onClick={() => setActiveTab('history')}
        >
          <Text>历史记录 ({stats.total})</Text>
        </View>
      </View>

      {activeTab === 'new' ? (
        <>
          <View className={styles.newReportHeader}>
            <Text className={styles.nrTitle}>📝 一键生成政务快报</Text>
            <Text className={styles.nrDesc}>
              系统自动关联最新预警信息，您只需补充现场核实情况和处置建议，即可生成规范快报并转发给领导或应急群
            </Text>
            <View className={styles.createBtn} onClick={handleCreateNew}>
              <Text>⚡</Text>
              <Text>从最新预警自动生成</Text>
            </View>
          </View>

          {fillTip && (
            <View style={{
              margin: '0 32rpx 24rpx',
              padding: '20rpx 24rpx',
              background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
              border: '1rpx solid #bfdbfe',
              borderRadius: '16rpx',
              display: 'flex',
              alignItems: 'center',
              gap: '12rpx'
            }}>
              <Text style={{ fontSize: '28rpx' }}>✅</Text>
              <Text style={{ fontSize: '26rpx', color: '#1e40af', fontWeight: 500, lineHeight: 1.5 }}>
                {fillTip}
              </Text>
            </View>
          )}

          <View className={styles.formArea}>
            <View className={styles.formCard}>
              <View className={styles.formTitle}>
                <View className={styles.step}>1</View>
                <Text>快报基本信息</Text>
              </View>

              <View className={styles.formGroup}>
                <View className={styles.formLabel}>
                  <Text className={styles.labelText}>
                    <Text className={styles.required}>*</Text>快报标题
                  </Text>
                </View>
                <Input
                  className={styles.formInput}
                  placeholder="例如：关于江城区大面积停水情况的快报"
                  value={title}
                  onInput={(e) => setTitle(e.detail.value)}
                />
              </View>

              <View className={styles.formGroup}>
                <View className={styles.formLabel}>
                  <Text className={styles.labelText}>
                    <Text className={styles.required}>*</Text>预警等级
                  </Text>
                  <Text className={styles.autoFillTag}>自动匹配</Text>
                </View>
                <View className={styles.levelSelector}>
                  {(['urgent', 'important', 'normal', 'notice'] as AlertLevel[]).map((lv) => (
                    <View
                      key={lv}
                      className={classnames(styles.levelOption, styles[lv], level === lv && styles.active)}
                      onClick={() => setLevel(lv)}
                    >
                      <Text>{getLevelLabel(lv)}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className={styles.formGroup}>
                <View className={styles.formLabel}>
                  <Text className={styles.labelText}>
                    <Text className={styles.required}>*</Text>责任单位
                  </Text>
                  <Text className={styles.autoFillTag}>自动匹配</Text>
                </View>
                <Input
                  className={styles.formInput}
                  placeholder="例如：市水务局、江城区政府"
                  value={responsibleUnit}
                  onInput={(e) => setResponsibleUnit(e.detail.value)}
                />
              </View>

              <View style={{ display: 'flex', gap: '16rpx' }}>
                <View className={styles.formGroup} style={{ flex: 1 }}>
                  <View className={styles.formLabel}>
                    <Text className={styles.labelText}>联系人</Text>
                  </View>
                  <Input
                    className={styles.formInput}
                    placeholder="姓名"
                    value={contactPerson}
                    onInput={(e) => setContactPerson(e.detail.value)}
                  />
                </View>
                <View className={styles.formGroup} style={{ flex: 1 }}>
                  <View className={styles.formLabel}>
                    <Text className={styles.labelText}>联系电话</Text>
                  </View>
                  <Input
                    className={styles.formInput}
                    placeholder="电话"
                    value={contactPhone}
                    onInput={(e) => setContactPhone(e.detail.value)}
                    type="number"
                  />
                </View>
              </View>
            </View>

            <View className={styles.formCard}>
              <View className={styles.formTitle}>
                <View className={styles.step}>2</View>
                <Text>核心内容</Text>
              </View>

              <View className={styles.formGroup}>
                <View className={styles.formLabel}>
                  <Text className={styles.labelText}>
                    <Text className={styles.required}>*</Text>现场核实情况
                  </Text>
                </View>
                <Textarea
                  className={classnames(styles.formInput, styles.textarea)}
                  placeholder="请详细描述事件现场情况、影响范围、已采取的措施等..."
                  value={sceneVerify}
                  onInput={(e) => setSceneVerify(e.detail.value)}
                />
              </View>

              <View className={styles.formGroup}>
                <View className={styles.formLabel}>
                  <Text className={styles.labelText}>
                    <Text className={styles.required}>*</Text>建议口径/处置建议
                  </Text>
                </View>
                <Textarea
                  className={classnames(styles.formInput, styles.textarea)}
                  placeholder="请填写对外发布口径建议和内部处置建议..."
                  value={suggestedResponse}
                  onInput={(e) => setSuggestedResponse(e.detail.value)}
                />
              </View>

              <View className={styles.formGroup}>
                <View className={styles.formLabel}>
                  <Text className={styles.labelText}>补充说明（选填）</Text>
                </View>
                <Textarea
                  className={classnames(styles.formInput, styles.textarea)}
                  placeholder="其他需要说明的情况..."
                  value={additionalNotes}
                  onInput={(e) => setAdditionalNotes(e.detail.value)}
                />
              </View>
            </View>

            <View className={styles.formCard}>
              <View className={styles.formTitle}>
                <View className={styles.step}>3</View>
                <Text>转发对象（提交时选择）</Text>
              </View>
              <View className={styles.targetSelector}>
                {FORWARD_TARGETS.map((t) => (
                  <View
                    key={t}
                    className={classnames(
                      styles.targetOption,
                      selectedTargets.includes(t) && styles.active
                    )}
                    onClick={() => handleToggleTarget(t)}
                  >
                    <Text>{t}</Text>
                  </View>
                ))}
              </View>
              {selectedTargets.length > 0 && (
                <View style={{ marginTop: '24rpx', paddingTop: '24rpx', borderTop: '1rpx solid #f1f5f9' }}>
                  <Text style={{ fontSize: '24rpx', color: '#1e40af' }}>
                    已选择 {selectedTargets.length} 个转发对象
                  </Text>
                </View>
              )}
            </View>
          </View>
        </>
      ) : (
        <>
          <View style={{ padding: '0 32rpx' }}>
            <View style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16rpx', marginBottom: '32rpx' }}>
              {[
                { label: '全部', value: stats.total, color: '#1e40af' },
                { label: '已转发', value: stats.forwarded, color: '#10b981' },
                { label: '已提交', value: stats.submitted, color: '#f97316' },
                { label: '草稿', value: stats.draft, color: '#64748b' }
              ].map((s) => (
                <View
                  key={s.label}
                  style={{
                    background: '#fff',
                    borderRadius: '16rpx',
                    padding: '24rpx 16rpx',
                    textAlign: 'center',
                    boxShadow: '0 2rpx 12rpx rgba(0,0,0,0.06)'
                  }}
                >
                  <Text style={{ fontSize: '36rpx', fontWeight: 700, color: s.color, lineHeight: 1.2 }}>
                    {s.value}
                  </Text>
                  <Text style={{ fontSize: '22rpx', color: '#94a3b8', marginTop: '8rpx', display: 'block' }}>
                    {s.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View className={styles.sectionTitle}>
            <Text className={styles.title}>快报列表</Text>
            <Text className={styles.count}>按创建时间倒序</Text>
          </View>

          <View className={styles.reportList}>
            {reports.length > 0 ? (
              reports.map((r) => <ReportCard key={r.id} report={r} />)
            ) : (
              <View className={styles.emptyTip}>
                <Text className={styles.emptyIcon}>📭</Text>
                <Text className={styles.emptyText}>暂无历史快报记录</Text>
                <View className={styles.emptyBtn} onClick={() => setActiveTab('new')}>
                  <Text>+ 创建第一条快报</Text>
                </View>
              </View>
            )}
          </View>
        </>
      )}

      {activeTab === 'new' && (
        <View className={styles.bottomBar}>
          <Button className={styles.ghostBtn} onClick={resetForm}>
            <Text>清空</Text>
          </Button>
          <Button className={styles.ghostBtn} onClick={() => handleSubmit('save')}>
            <Text>💾 存草稿</Text>
          </Button>
          <Button className={styles.previewBtn} onClick={handlePreview}>
            <Text>👁️ 预览</Text>
          </Button>
          <Button
            className={styles.submitBtn}
            onClick={() => handleSubmit(selectedTargets.length > 0 ? 'forward' : 'submit')}
          >
            <Text>📤</Text>
            <Text>{selectedTargets.length > 0 ? '提交并转发' : '提交快报'}</Text>
          </Button>
        </View>
      )}

      {showPreview && (
        <View className={styles.previewModal} onClick={() => setShowPreview(false)}>
          <View className={styles.previewBox} onClick={(e) => e.stopPropagation && e.stopPropagation()}>
            <View className={styles.previewHeader}>
              <Text className={styles.pvTitle}>{title || '快报预览'}</Text>
              <View style={{ display: 'flex', gap: '12rpx', marginTop: '8rpx', flexWrap: 'wrap' }}>
                <Tag type="level" level={level} />
                <View style={{ fontSize: '22rpx', color: 'rgba(255,255,255,0.8)' }}>
                  编制人：{currentUser.name}
                </View>
              </View>
              <Text className={styles.pvInfo}>编制时间：{timeStr}</Text>
            </View>
            <ScrollView className={styles.previewBody} scrollY>
              {responsibleUnit && (
                <View className={styles.previewSection}>
                  <Text className={styles.psLabel}>责任单位</Text>
                  <Text className={styles.psContent}>{responsibleUnit}</Text>
                </View>
              )}
              {(contactPerson || contactPhone) && (
                <View className={styles.previewSection}>
                  <Text className={styles.psLabel}>联系方式</Text>
                  <Text className={styles.psContent}>
                    {contactPerson} {contactPhone && `· ${contactPhone}`}
                  </Text>
                </View>
              )}
              <View className={styles.previewSection}>
                <Text className={styles.psLabel}>现场核实情况</Text>
                <Text className={styles.psContent}>{sceneVerify || '（待填写）'}</Text>
              </View>
              <View className={styles.previewSection}>
                <Text className={styles.psLabel}>建议口径/处置建议</Text>
                <Text className={styles.psContent}>{suggestedResponse || '（待填写）'}</Text>
              </View>
              {additionalNotes && (
                <View className={styles.previewSection}>
                  <Text className={styles.psLabel}>补充说明</Text>
                  <Text className={styles.psContent}>{additionalNotes}</Text>
                </View>
              )}
              {selectedTargets.length > 0 && (
                <View className={styles.previewSection}>
                  <Text className={styles.psLabel}>转发对象</Text>
                  <Text className={styles.psContent}>{selectedTargets.join('、')}</Text>
                </View>
              )}
            </ScrollView>
            <View className={styles.previewFooter}>
              <Button className={styles.ghostBtn} style={{ flex: 1 }} onClick={() => setShowPreview(false)}>
                <Text>返回编辑</Text>
              </Button>
              <Button
                className={styles.submitBtn}
                style={{ flex: 1 }}
                onClick={() => {
                  setShowPreview(false);
                  handleSubmit(selectedTargets.length > 0 ? 'forward' : 'submit');
                }}
              >
                <Text>确认提交</Text>
              </Button>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default ReportPage;
