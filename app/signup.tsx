import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";

export default function Signup() {
  return (
    <View style={styles.container}>
      <TextInput placeholder="Username" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} />

      <Text style={styles.terms}>
        By continuing you agree to our Terms of Service
      </Text>

      <Pressable style={styles.btn}>
        <Text style={{ color: "#fff" }}>Sign Up</Text>
      </Pressable>

      <Text style={{ textAlign: "center", marginTop: 20 }}>
        Already have account? Login
      </Text>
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
  terms: { color: "gray", fontSize: 12 },
  btn: {
    backgroundColor: "#53B175",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
});