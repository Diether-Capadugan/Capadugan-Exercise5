import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#000814", "#001D3D", "#003566"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.background}
    >
      <View style={styles.glassCard}>
        <Text style={styles.surpriseTitle}>The Wait is Over!</Text>

        <Text style={styles.welcomeHero}>
          Welcome to the <Text style={styles.highlightText}>Future.</Text>
        </Text>

        <View style={styles.glowDivider} />

        <Text style={styles.description}>
          We’ve prepared something special just for you. Your journey into the
          ultimate dark workspace begins now. Are you ready for what's next?
        </Text>

        <TouchableOpacity
          style={styles.exploreButton}
          onPress={() => console.log("Explore pressed")}
        >
          <Text style={styles.buttonText}>Start Exploring</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutLink}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.logoutText}>Sign Out</Text>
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
    width: width * 0.9,
    padding: 30,
    borderRadius: 35,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.12)",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 10,
  },
  surpriseTitle: {
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 4,
    color: "#00B4D8",
    fontWeight: "700",
    marginBottom: 10,
  },
  welcomeHero: {
    fontSize: 42,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
    lineHeight: 48,
  },
  highlightText: {
    color: "#007AFF",
  },
  glowDivider: {
    width: 60,
    height: 4,
    backgroundColor: "#007AFF",
    borderRadius: 2,
    marginVertical: 25,
    shadowColor: "#007AFF",
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  description: {
    fontSize: 17,
    color: "#CBD5E0",
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "300",
    marginBottom: 35,
  },
  exploreButton: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
    shadowColor: "#fff",
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  buttonText: {
    color: "#000814",
    fontWeight: "800",
    fontSize: 18,
    letterSpacing: 0.5,
  },
  logoutLink: {
    marginTop: 25,
  },
  logoutText: {
    color: "rgba(255, 255, 255, 0.4)",
    fontSize: 14,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
});
