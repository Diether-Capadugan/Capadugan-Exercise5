import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data: any) => router.replace("/HomeScreen");

  return (
    <LinearGradient colors={["#000814", "#001D3D"]} style={styles.background}>
      <View style={styles.glassCard}>
        <Text style={styles.header}>Welcome</Text>
        <Text style={styles.subHeader}>Log in to your account</Text>

        <Controller
          control={control}
          name="email"
          rules={{ required: "Email is required" }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#aaa"
              onChangeText={onChange}
              value={value}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          rules={{ required: "Password is required" }}
          render={({ field: { onChange, value } }) => (
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#aaa"
              secureTextEntry
              onChangeText={onChange}
              value={value}
            />
          )}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/RegisterScreen")}>
          <Text style={styles.linkText}>
            New here?{" "}
            <Text style={{ color: "#007AFF", fontWeight: "bold" }}>
              Create Account
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  glassCard: {
    width: Dimensions.get("window").width * 0.88,
    padding: 25,
    borderRadius: 28,
    backgroundColor: "rgba(255, 255, 255, 0.07)", // Ultra-thin glass
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
  },
  header: {
    fontSize: 32,
    fontWeight: "900",
    color: "#fff",
    marginBottom: 5,
  },
  subHeader: {
    fontSize: 15,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 25,
    fontWeight: "300",
  },
  input: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    padding: 16,
    borderRadius: 15,
    color: "#fff",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  button: {
    width: "100%",
    backgroundColor: "#007AFF",
    padding: 18,
    borderRadius: 15,
    marginTop: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  linkText: { color: "#888", marginTop: 20, fontSize: 14 },
  photoPicker: { marginBottom: 20 },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderStyle: "dashed",
  },
  photo: { width: 100, height: 100, borderRadius: 50 },
  welcomeText: {
    color: "#fff",
    fontSize: 20,
    marginVertical: 10,
    fontWeight: "600",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 15,
  },
});
