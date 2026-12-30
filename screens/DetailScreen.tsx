import { useState } from 'react';
import {
  ScrollView, ImageBackground, View, Text, TextInput, Switch, Modal, Pressable, Share, Alert, StyleSheet,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { COVERS } from '../components/covers';
import { distanceKm, SCHOOL } from '../utils/distance';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const BLUE = '#0369A1';
const RED = '#DC2626';

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay, index } = route.params;
  const distance = distanceKm(SCHOOL, homestay).toFixed(1);
  const price = `${String(homestay.price).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;

  const [showForm, setShowForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [errors, setErrors] = useState({ name: '', phone: '' });

  const submit = () => {
    const next = {
      name: name.trim() ? '' : 'Vui lòng nhập họ tên',
      phone: /^0\d{9}$/.test(phone) ? '' : 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0',
    };
    setErrors(next);
    if (!next.name && !next.phone) setShowConfirm(true);
  };

  const accept = () => {
    setShowConfirm(false);
    Alert.alert('Thành công', 'Bạn đã đặt phòng.');
    navigation.popToTop();
  };

  return (
    <ScrollView style={styles.screen} keyboardShouldPersistTaps="handled">
      <ImageBackground source={COVERS[index % COVERS.length]} style={styles.hero}>
        <View style={styles.dim} />
        <Text style={styles.title}>{homestay.name.toUpperCase()}</Text>
        <Text style={styles.area}>📍 {homestay.area}</Text>
      </ImageBackground>

      <View style={styles.facts}>
        <View style={styles.fact}>
          <Text style={styles.price}>{price}</Text>
          <Text style={styles.caption}>Giá phòng</Text>
        </View>
        <View style={[styles.fact, styles.divider]}>
          <Text style={styles.distance}>{distance} km</Text>
          <Text style={styles.caption}>Cách Trường</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.heading}>GIỚI THIỆU</Text>
        <Text style={styles.text}>{homestay.desc}</Text>

        <Pressable style={styles.primary} onPress={() => setShowForm(!showForm)}>
          <Text style={styles.primaryText}>{showForm ? '✖ Đóng biểu mẫu' : '🛎️ Đặt phòng'}</Text>
        </Pressable>

        {showForm && (
          <View style={styles.form}>
            <Text style={styles.heading}>THÔNG TIN NGƯỜI ĐẶT</Text>
            <TextInput style={styles.input} placeholder="Họ tên" placeholderTextColor="#64748B"
              value={name} onChangeText={setName} />
            {!!errors.name && <Text style={styles.error}>{errors.name}</Text>}

            <TextInput style={styles.input} placeholder="Số điện thoại" placeholderTextColor="#64748B"
              value={phone} onChangeText={setPhone} keyboardType="number-pad" maxLength={10} />
            {!!errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

            <View style={styles.switchRow}>
              <Text style={styles.text}>Có ăn sáng</Text>
              <Switch value={breakfast} onValueChange={setBreakfast} trackColor={{ true: BLUE }} />
            </View>

            <Pressable style={styles.primary} onPress={submit}>
              <Text style={styles.primaryText}>✔ Xác nhận đặt phòng</Text>
            </Pressable>
          </View>
        )}

        <Pressable style={styles.outline}
          onPress={() => Share.share({ message: `${homestay.name} - ${price}, cách Trường ${distance} km` })}>
          <Text style={styles.outlineText}>📤 Chia sẻ cho bạn bè</Text>
        </Pressable>
        <Pressable style={styles.outline} onPress={() => navigation.goBack()}>
          <Text style={styles.outlineText}>← Về danh sách</Text>
        </Pressable>
      </View>

      <Modal visible={showConfirm} transparent animationType="fade"
        onRequestClose={() => setShowConfirm(false)}>
        <View style={styles.backdrop}>
          <View style={styles.dialog}>
            <Text style={styles.heading}>XÁC NHẬN ĐẶT PHÒNG</Text>
            <Text style={styles.text}>Homestay: {homestay.name}</Text>
            <Text style={styles.text}>Họ tên: {name.trim()}</Text>
            <Text style={styles.text}>Điện thoại: {phone}</Text>
            <Text style={styles.text}>Ăn sáng: {breakfast ? 'Có' : 'Không'}</Text>

            <Pressable style={styles.primary} onPress={accept}>
              <Text style={styles.primaryText}>Đồng ý</Text>
            </Pressable>
            <Pressable style={styles.outline} onPress={() => setShowConfirm(false)}>
              <Text style={styles.outlineText}>Huỷ</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  hero: { height: 260, justifyContent: 'flex-end', paddingHorizontal: 20, paddingBottom: 46 },
  dim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)' },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: '800' },
  area: { color: '#E0F2FE', fontSize: 15, marginTop: 8 },
  facts: {
    flexDirection: 'row', marginHorizontal: 20, marginTop: -28, backgroundColor: '#FFFFFF',
    borderWidth: 1, borderColor: '#BAE6FD', borderRadius: 12,
  },
  fact: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  divider: { borderLeftWidth: 1, borderLeftColor: '#BAE6FD' },
  price: { color: RED, fontSize: 18, fontWeight: '700' },
  distance: { color: BLUE, fontSize: 18, fontWeight: '700' },
  caption: { color: '#64748B', fontSize: 12, marginTop: 4 },
  body: { padding: 20 },
  heading: { color: BLUE, fontSize: 15, fontWeight: '800', marginBottom: 8 },
  text: { color: '#334155', fontSize: 15, lineHeight: 23 },
  form: { marginTop: 16, paddingTop: 16, borderTopWidth: 2, borderTopColor: BLUE },
  input: {
    borderWidth: 1, borderColor: '#BAE6FD', borderRadius: 8, padding: 12,
    marginTop: 10, color: '#0F172A',
  },
  error: { color: RED, fontSize: 13, marginTop: 4 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  primary: { backgroundColor: BLUE, borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 18 },
  primaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  outline: { borderWidth: 1, borderColor: BLUE, borderRadius: 8, padding: 13, alignItems: 'center', marginTop: 10 },
  outlineText: { color: BLUE, fontSize: 15, fontWeight: '600' },
  backdrop: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: 'rgba(0,0,0,0.5)' },
  dialog: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20 },
});