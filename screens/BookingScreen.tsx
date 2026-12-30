import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  Pressable,
  StyleSheet,
  Modal,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types';
import { colors, space } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ navigation, route }: Props) {
  const { homestay } = route.params;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const [modalVisible, setModalVisible] = useState(false);

  const validate = () => {
    let valid = true;

    if (fullName.trim() === '') {
      setNameError('Họ tên không được để trống');
      valid = false;
    } else {
      setNameError('');
    }

    const normalizedPhone = phone.trim();
    const phoneRegex = /^0\d{9}$/;

    if (!phoneRegex.test(normalizedPhone)) {
      setPhoneError('Số điện thoại phải có 10 chữ số và bắt đầu bằng 0');
      valid = false;
    } else {
      setPhoneError('');
    }

    return valid;
  };

  const handleBooking = () => {
    if (validate()) {
      setModalVisible(true);
    }
  };

  const handleConfirm = () => {
    setModalVisible(false);

    Alert.alert('Thành công', 'Đặt phòng thành công!', [
      {
        text: 'OK',
        onPress: () => navigation.popToTop(),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đặt phòng: {homestay.name}</Text>

      {/* Họ tên */}
      <Text style={styles.label}>Họ và tên</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập họ tên"
        placeholderTextColor={colors.mute}
        value={fullName}
        onChangeText={setFullName}
      />
      {nameError !== '' && <Text style={styles.error}>{nameError}</Text>}

      {/* Số điện thoại */}
      <Text style={styles.label}>Số điện thoại</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập số điện thoại"
        placeholderTextColor={colors.mute}
        value={phone}
        onChangeText={setPhone}
        keyboardType="number-pad"
        maxLength={10}
      />
      {phoneError !== '' && <Text style={styles.error}>{phoneError}</Text>}

      {/* Ăn sáng */}
      <View style={styles.switchRow}>
        <Text style={styles.label}>Có ăn sáng</Text>
        <Switch value={breakfast} onValueChange={setBreakfast} />
      </View>

      {/* Nút đặt phòng */}
      <Pressable style={styles.button} onPress={handleBooking}>
        <Text style={styles.buttonText}>Xác nhận thông tin</Text>
      </Pressable>

      {/* Modal xác nhận */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Xác nhận đặt phòng</Text>

            <Text style={styles.modalLine}>Homestay: {homestay.name}</Text>
            <Text style={styles.modalLine}>Họ tên: {fullName.trim()}</Text>
            <Text style={styles.modalLine}>Số điện thoại: {phone.trim()}</Text>
            <Text style={styles.modalLine}>
              Có ăn sáng: {breakfast ? 'Có' : 'Không'}
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Huỷ</Text>
              </Pressable>

              <Pressable style={styles.confirmButton} onPress={handleConfirm}>
                <Text style={styles.confirmText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.lg,
    backgroundColor: colors.bg,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: colors.ink,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.ink,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 5,
    color: colors.ink,
  },
  error: {
    color: 'red',
    fontSize: 13,
    marginBottom: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  button: {
    backgroundColor: colors.brand,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 22,
    borderRadius: 16,
    gap: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.ink,
  },
  modalLine: {
    fontSize: 15,
    color: colors.ink,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 15,
  },
  cancelButton: {
    flex: 1,
    padding: 13,
    borderRadius: 8,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
  },
  cancelText: {
    color: '#111827',
    fontWeight: '600',
  },
  confirmButton: {
    flex: 1,
    padding: 13,
    borderRadius: 8,
    backgroundColor: colors.brand,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});