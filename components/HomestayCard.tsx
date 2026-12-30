import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import type { Homestay } from '../types';
import { COVERS } from './covers';

// Xếp nhiều dải mờ, càng xuống dưới càng đậm, không cần cài thêm thư viện
const SHADES = Array.from({ length: 12 }, (_, i) => ((i + 1) / 12) ** 2 * 0.75);

type Props = {
  homestay: Homestay;
  index: number;
  isFavorite: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

export default function HomestayCard({ homestay, index, isFavorite, onPress, onLongPress }: Props) {
  const price = `${String(homestay.price).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.cover}>
        <Image source={COVERS[index % COVERS.length]} style={styles.image} resizeMode="cover" />
        <View style={styles.shade}>
          {SHADES.map((opacity, i) => (
            <View key={i} style={{ flex: 1, backgroundColor: `rgba(0,0,0,${opacity})` }} />
          ))}
        </View>
        {isFavorite && <Text style={styles.heart}>❤️</Text>}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{homestay.name.toUpperCase()}</Text>
        <Text style={styles.address} numberOfLines={1}>📍 {homestay.area}</Text>
        <Text style={styles.price}>💰 {price}</Text>
        <Text style={styles.view}>👁️ Xem home</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0F2FE',
  },
  pressed: { backgroundColor: '#F0F9FF' },
  cover: { width: '46%', aspectRatio: 16 / 9, borderRadius: 10, overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  shade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '60%' },
  heart: { position: 'absolute', left: 8, bottom: 6, fontSize: 18 },
  info: { flex: 1, marginLeft: 12 },
  name: { color: '#0369A1', fontSize: 17, fontWeight: '800' },
  address: { color: '#475569', fontSize: 13, marginTop: 4 },
  price: { color: '#DC2626', fontSize: 14, fontWeight: '700', marginTop: 3 },
  view: { color: '#0369A1', fontSize: 13, fontWeight: '600', marginTop: 5 },
});