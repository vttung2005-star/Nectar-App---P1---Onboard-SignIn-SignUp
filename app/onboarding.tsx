import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Onboarding() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/onboarding.jpg")}
        style={styles.image}
      />

      <Text style={styles.title}>Welcome to our store</Text>
      <Text style={styles.sub}>
        Get your groceries in as fast as one hour
      </Text>

      <Pressable style={styles.btn} onPress={() => router.push("/signin")}>
        <Text style={styles.btnText}>Get Started</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center" },
  image: {
    width: "100%",
    height: 350,
    resizeMode: "cover",
  },
  title: { fontSize: 24, fontWeight: "bold", marginTop: 20 },
  sub: { color: "gray", marginTop: 10 },
  btn: {
    backgroundColor: "#53B175",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },
  btnText: { color: "#fff" },
});