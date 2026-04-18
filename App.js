import React, { useState, useEffect } from 'react';

import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import KartuProfil from "./components/KartuProfil";

export default function App() {

  // STATE
  const [kodeKelas, setKodeKelas] = useState('');
  const [isHadir, setIsHadir] = useState(false);
  const [waktuAbsen, setWaktuAbsen] = useState('');
  const [jamRealtime, setJamRealtime] = useState('Memuat jam...');

  const studentData = {
    nama: 'Ananda Zelfa Syahira',
    nim: '0320240010',
    prodi: 'MIN - Politeknik Astra',
  };

  // MOUNTING
  useEffect(() => {
    const intervalJam = setInterval(() => {
      const waktu = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });

      setJamRealtime(waktu);
    }, 1000);

    return () => clearInterval(intervalJam);
  }, []);

  // UPDATE
  useEffect(() => {
    if (isHadir === true) {
      console.log(`[UPDATING] Sukses presensi pada pukul: ${waktuAbsen}`);
    }
  }, [isHadir, waktuAbsen]);

  // HANDLER
  const handleAbsen = () => {
    if (kodeKelas.trim() === '') {
      alert('Masukkan kode kelas terlebih dahulu!');
      return;
    }

    setIsHadir(true);
    setWaktuAbsen(jamRealtime);
  };

  // ✅ RETURN HARUS MASIH DI DALAM FUNCTION
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Sistem Presensi</Text>
          <Text style={styles.clockText}>{jamRealtime}</Text>
        </View>

        <KartuProfil student={studentData} />

        <View style={styles.actionSection}>
          {isHadir ? (
            <View style={styles.successCard}>
              <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/190/190411.png' }}
                style={styles.successIcon}
              />
              <Text style={styles.successText}>Presensi Berhasil!</Text>
              <Text style={styles.timeText}>Tercatat pada: {waktuAbsen} WIB</Text>
              <Text style={styles.codeText}>Kode Terverifikasi: {kodeKelas}</Text>
            </View>
          ) : (
            <View style={styles.inputCard}>
              <Text style={styles.instructionText}>Masukkan Kode Kelas:</Text>
              <Text style={styles.noteText}>(Simulasi dari hasil Scan QR Kamera)</Text>

              <TextInput
                style={styles.input}
                placeholder="Contoh: TRPL-03"
                value={kodeKelas}
                onChangeText={setKodeKelas}
                autoCapitalize="characters"
              />

              <TouchableOpacity style={styles.buttonSubmit} onPress={handleAbsen}>
                <Text style={styles.buttonText}>Konfirmasi Kehadiran</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// ✅ STYLE DI LUAR FUNCTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#9fb2c9",
  },
  header: {
    backgroundColor: "rgb(49, 55, 131)",
    paddingVertical: 25,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 5,
    marginBottom: 20,
  },
  headerTitle: {
    color: "#F3EFE0",
    fontSize: 24,
    fontWeight: "bold",
  },
  clockText: {
    color: "#D4E2D4",
    fontSize: 14,
    marginTop: 5,
  },
  actionSection: {
    marginTop: 20,
    marginHorizontal: 25,
  },
  inputCard: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 20,
    elevation: 3,
  },
  instructionText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4A5D4E",
    marginBottom: 5,
  },
  noteText: {
    fontSize: 12,
    color: "#8C9A8E",
    marginBottom: 15,
    fontStyle: "italic",
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#D4E2D4",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#F9FBF9",
    marginBottom: 20,
    fontSize: 16,
    color: "#4A5D4E",
  },
  buttonSubmit: {
    backgroundColor: "rgb(87, 202, 105)",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  successCard: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 25,
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#7A9482",
    elevation: 4,
  },
  successIcon: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },
  successText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4A5D4E",
    marginBottom: 10,
  },
  timeText: {
    fontSize: 16,
    color: "#5F7464",
    marginBottom: 5,
  },
  codeText: {
    fontSize: 14,
    color: "#7A9482",
    marginTop: 10,
    fontWeight: "600",
    backgroundColor: "#F3EFE0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
});