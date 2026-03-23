import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      <Text style={styles.forgot}>Forgot Password?</Text>

      <Pressable style={styles.btn}>
        <Text style={{ color: "#fff" }}>Log In</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/signup")}>
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Don’t have account? Signup
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: {
    borderBottomWidth: 1,
    marginBottom: 20,
    padding: 10,
  },
  forgot: { textAlign: "right", color: "gray" },
  btn: {
    backgroundColor: "#53B175",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
});