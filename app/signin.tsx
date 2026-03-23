import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function SignIn() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Get your groceries</Text>

      <Pressable style={styles.input} onPress={() => router.push("/phone")}>
        <Text>+84 Enter phone</Text>
      </Pressable>

      <Text style={styles.or}>Or connect</Text>

      <Pressable style={styles.google}>
        <Text style={styles.white}>Google</Text>
      </Pressable>

      <Pressable style={styles.fb}>
        <Text style={styles.white}>Facebook</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  input: { borderBottomWidth: 1, padding: 10 },
  or: { textAlign: "center", margin: 20, color: "gray" },
  google: {
    backgroundColor: "#5383EC",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  fb: {
    backgroundColor: "#3b5998",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  white: { color: "#fff" },
});