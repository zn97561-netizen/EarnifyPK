
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert
} from 'react-native';

export default function App() {
  const [phone, setPhone] = useState('');
  const [page, setPage] = useState('login');

  const menu = [
    'Watch Videos',
    'Play Games',
    'Daily Tasks',
    'Refer Friends',
    'My Wallet',
    'JazzCash Withdrawal',
    'Easypaisa Withdrawal'
  ];

  return (
    <ScrollView style={s.container}>
      <Text style={s.logo}>EarnifyPK</Text>
      <Text style={s.sub}>Earn More. Grow More.</Text>

      {page === 'login' ? (
        <>
          <Text style={s.heading}>Welcome</Text>
          <TextInput
            style={s.input}
            placeholder="+923XXXXXXXXX"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          <TouchableOpacity
            style={s.button}
            onPress={() => Alert.alert(
              'Setup Required',
              'Real OTP login backend abhi connect karna baqi hai.'
            )}
          >
            <Text style={s.btn}>Continue</Text>
          </TouchableOpacity>
          <Text style={s.note}>
            Secure mobile verification
          </Text>
        </>
      ) : (
        <>
          <Text style={s.heading}>{page}</Text>
          <TouchableOpacity
            style={s.button}
            onPress={() => setPage('Home')}
          >
            <Text style={s.btn}>Back Home</Text>
          </TouchableOpacity>
        </>
      )}

      <View style={s.wallet}>
        <Text style={s.white}>My Wallet</Text>
        <Text style={s.amount}>Rs. 0.00</Text>
        <Text style={s.note}>Available Balance</Text>
      </View>

      {menu.map(item => (
        <TouchableOpacity
          key={item}
          style={s.item}
          onPress={() => setPage(item)}
        >
          <Text style={s.white}>{item}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101827', padding: 20 },
  logo: { color: '#36D399', fontSize: 34, fontWeight: 'bold', textAlign: 'center', marginTop: 45 },
  sub: { color: '#aaa', textAlign: 'center', margin: 12 },
  heading: { color: 'white', fontSize: 23, marginTop: 25 },
  input: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginTop: 20 },
  button: { backgroundColor: '#36D399', padding: 16, borderRadius: 10, marginTop: 15 },
  btn: { color: '#101827', textAlign: 'center', fontWeight: 'bold' },
  wallet: { backgroundColor: '#20344a', padding: 22, borderRadius: 15, marginVertical: 25 },
  white: { color: 'white', fontSize: 17, fontWeight: 'bold' },
  amount: { color: '#36D399', fontSize: 32, fontWeight: 'bold', marginVertical: 10 },
  note: { color: '#aaa', textAlign: 'center', marginTop: 12 },
  item: { backgroundColor: '#20344a', padding: 18, borderRadius: 10, marginBottom: 12 }
});
