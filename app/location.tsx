import { View, Text, TextInput, Pressable, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Location() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/map.jpg")}
        style={styles.img}
      />

      <Text style={styles.title}>Select your location</Text>

      <TextInput placeholder="Your Zone" style={styles.input} />
      <TextInput placeholder="Your Area" style={styles.input} />

      <Pressable style={styles.btn} onPress={() => router.push("/login")}>
        <Text style={{ color: "#fff" }}>Submit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  img: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 20,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#53B175",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});