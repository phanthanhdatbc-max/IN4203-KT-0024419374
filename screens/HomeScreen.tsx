import { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { distanceKm, SCHOOL } from '../utils/distance';
import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import type { Homestay, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const BLUE = '#0369A1';

export default function HomeScreen({ navigation }: Props) {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const [sortBy, setSortBy] = useState<'near' | 'cheap' | null>(null);

  useEffect(() => {
    fetchHomestays()
      .then(setHomestays)
      .catch((error) => console.log('Lỗi tải dữ liệu:', error))
      .finally(() => setLoading(false));
  }, []);

  const toggleFavorite = (id: string) =>
    setFavorites((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );

  const query = keyword.trim().toLowerCase();
  const results = homestays.filter((h) => h.name.toLowerCase().includes(query));

  // Sắp xếp trên bản sao do filter tạo ra, không đổi dữ liệu gốc
  if (sortBy === 'near') {
    results.sort((a, b) => distanceKm(SCHOOL, a) - distanceKm(SCHOOL, b));
  } else if (sortBy === 'cheap') {
    results.sort((a, b) => a.price - b.price);
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={BLUE} />
        <Text style={styles.loadingText}>Đang tải homestay...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Bạn muốn ở đâu?"
          placeholderTextColor="#64748B"
          value={keyword}
          onChangeText={setKeyword}
        />
      </View>

      <View style={styles.sortRow}>
        {(['near', 'cheap'] as const).map((key) => (
          <Pressable
            key={key}
            style={[styles.chip, sortBy === key && styles.chipOn]}
            onPress={() => setSortBy(sortBy === key ? null : key)}
          >
            <Text style={[styles.chipText, sortBy === key && styles.chipTextOn]}>
              {key === 'near' ? '📍 Gần Trường' : '💰 Giá thấp'}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            index={homestays.indexOf(item)}
            isFavorite={favorites.includes(item.id)}
            onPress={() => navigation.navigate('Detail', { homestay: item, index: homestays.indexOf(item) })}
            onLongPress={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  loadingText: { marginTop: 12, color: BLUE },
  searchBar: { backgroundColor: BLUE, paddingHorizontal: 16, paddingVertical: 14 },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0F172A',
  },
  sortRow: { flexDirection: 'row', paddingHorizontal: 12, paddingTop: 10, gap: 8 },
  chip: { borderWidth: 1, borderColor: BLUE, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  chipOn: { backgroundColor: BLUE },
  chipText: { color: BLUE, fontWeight: '600' },
  chipTextOn: { color: '#FFFFFF' },
  empty: { textAlign: 'center', marginTop: 48, fontSize: 16, color: '#64748B' },
});