import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { filterConfig } from '@/data/mockData';
import type { FilterOption } from '@/types';

interface FilterBarProps {
  selectedDistrict: string;
  selectedDepartment: string;
  selectedTopic: string;
  onChange: (key: 'district' | 'department' | 'topic', value: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  selectedDistrict,
  selectedDepartment,
  selectedTopic,
  onChange
}) => {
  const renderOptions = (options: FilterOption[], selected: string, key: 'district' | 'department' | 'topic') => {
    return options.slice(0, 6).map((opt) => (
      <View
        key={opt.value}
        className={classnames(styles.optionItem, selected === opt.value && styles.active)}
        onClick={() => onChange(key, opt.value)}
      >
        <Text>{opt.label}</Text>
      </View>
    ));
  };

  return (
    <View className={styles.filterContainer}>
      <View className={styles.filterRow}>
        <Text className={styles.filterLabel}>辖区</Text>
        <View className={styles.filterOptions}>
          {renderOptions(filterConfig.districts, selectedDistrict, 'district')}
        </View>
      </View>
      <View className={styles.filterRow}>
        <Text className={styles.filterLabel}>部门</Text>
        <View className={styles.filterOptions}>
          {renderOptions(filterConfig.departments, selectedDepartment, 'department')}
        </View>
      </View>
      <View className={styles.filterRow}>
        <Text className={styles.filterLabel}>主题</Text>
        <View className={styles.filterOptions}>
          {renderOptions(filterConfig.topics, selectedTopic, 'topic')}
        </View>
      </View>
    </View>
  );
};

export default FilterBar;
