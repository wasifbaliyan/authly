import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/Button";

export default function HomeScreen() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.name}>{user?.name}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text style={styles.cardTitle}>Profile</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Ionicons name="person-outline" size={18} color="#6c757d" />
            <Text style={styles.detailLabel}>Name</Text>
            <Text style={styles.detailValue}>{user?.name}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="mail-outline" size={18} color="#6c757d" />
            <Text style={styles.detailLabel}>Email</Text>
            <Text style={styles.detailValue}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Button
            title="Log Out"
            onPress={handleLogout}
            variant="outline"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  header: {
    marginBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: "#6c757d",
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a2e",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#4361ee",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#dee2e6",
    marginVertical: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: "#6c757d",
    width: 50,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1a1a2e",
    flex: 1,
  },
  footer: {
    marginTop: "auto",
    paddingBottom: 24,
  },
});
